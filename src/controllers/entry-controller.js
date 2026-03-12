import {
  //listAllEntries,
  findEntryById,
  addEntry,
  listAllEntriesByUserId,
  updateEntryById,
  removeEntryById,
} from '../models/entry-model.js';

const getEntries = async (req, res) => {
  // haetaan kaikkien käyttäjien merkinnät
  //const result = await listAllEntries();
  // haetaan kirjautuneen (token) käyttäjän omat merkinnät
  const result = await listAllEntriesByUserId(req.user.user_id);
  if (!result.error) {
    res.json(result);
  } else {
    res.status(500);
    res.json(result);
  }
};

const getEntryById = async (req, res) => {
  const entry = await findEntryById(req.params.id);
  if (entry) {
    res.json(entry);
  } else {
    res.sendStatus(404);
  }
};

const postEntry = async (req, res) => {
  const {entry_date, mood, weight, sleep_hours, notes} = req.body;
  // user property (& id) is added to req by authentication middleware
  const user_id = req.user.user_id;
  if (entry_date && (weight || mood || sleep_hours || notes) && user_id) {
    const result = await addEntry({user_id, ...req.body});
    if (result.entry_id) {
      res.status(201);
      res.json({message: 'New entry added.', ...result});
    } else {
      res.status(500);
      res.json(result);
    }
  } else {
    res.sendStatus(400);
  }
};


const putEntry = async (req, res) => {
  try {
    const {entry_date, mood, weight, sleep_hours, notes} = req.body;

    const result = await updateEntryById(req.params.id, req.user.user_id, {
      entry_date,
      mood,
      weight,
      sleep_hours,
      notes,
    });

    if (result?.error) {
      return res.status(500).json(result);
    }
    if (result.affectedRows === 0) {
      return res.status(404).json({message: 'Entry not found'});
    }
    res.json({message: 'Entry updated'});
  } catch (error) {
    console.error(error);
    res.status(500).json({message: 'Internal server error'});
  }
};

const deleteEntry = async (req, res) => {
  const affectedRows = await removeEntryById(req.params.id, req.user.user_id);
  if (affectedRows > 0) {
    res.json({message: 'entry deleted'});
  } else {
    res.status(404).json({message: 'entry not found'});
  }
};

export {getEntries, getEntryById, postEntry, putEntry, deleteEntry};
