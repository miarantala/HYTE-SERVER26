import {
  listAllSleepByUserId,
  findSleepById,
  addSleep,
  updateSleepById,
  removeSleepById,
} from '../models/sleep-model.js';

const getSleepEntries = async (req, res) => {
  try {
    const result = await listAllSleepByUserId(req.user.user_id);

    if (result?.error) {
      return res.status(500).json(result);
    }

    res.json(result);
  } catch (error) {
    console.error('getSleepEntries error:', error);
    res.status(500).json({message: 'Internal server error'});
  }
};

const getSleepById = async (req, res) => {
  try {
    const result = await findSleepById(req.params.id, req.user.user_id);

    if (result?.error) {
      return res.status(500).json(result);
    }

    if (!result) {
      return res.status(404).json({message: 'Sleep entry not found'});
    }

    res.json(result);
  } catch (error) {
    console.error('getSleepById error:', error);
    res.status(500).json({message: 'Internal server error'});
  }
};

const postSleep = async (req, res) => {
  try {
    const {sleep_start, sleep_end, quality, notes} = req.body;
    const user_id = req.user.user_id;

    if (!sleep_start || !sleep_end) {
      return res.status(400).json({message: 'sleep_start and sleep_end are required'});
    }

    const result = await addSleep({
      user_id,
      sleep_start,
      sleep_end,
      quality,
      notes,
    });

    if (result?.error) {
      return res.status(500).json(result);
    }

    res.status(201).json({
      message: 'New sleep entry added',
      ...result,
    });
  } catch (error) {
    console.error('postSleep error:', error);
    res.status(500).json({message: 'Internal server error'});
  }
};

const putSleep = async (req, res) => {
  try {
    const {sleep_start, sleep_end, quality, notes} = req.body;
    if (!sleep_start || !sleep_end) {
      return res.status(400).json({message: 'sleep_start and sleep_end are required'});
    }
    const result = await updateSleepById(req.params.id, req.user.user_id, {
      sleep_start,
      sleep_end,
      quality,
      notes,
    });

    if (result?.error) {
      return res.status(500).json(result);
    }
    if (result.affectedRows === 0) {
      return res.status(404).json({message: 'Sleep entry not found'});
    }
    res.json({message: 'Sleep entry updated'});
  } catch (error) {
    console.error('putSleep error:', error);
    res.status(500).json({message: 'Internal server error'});
  }
};

const deleteSleep = async (req, res) => {
  try {
    const result = await removeSleepById(req.params.id, req.user.user_id);
    if (result?.error) {
      return res.status(500).json(result);
    }
    if (result.affectedRows === 0) {
      return res.status(404).json({message: 'Sleep entry not found'});
    }
    res.json({message: 'Sleep entry deleted'});
  } catch (error) {
    console.error('deleteSleep error:', error);
    res.status(500).json({message: 'Internal server error'});
  }
};

export {
  getSleepEntries,
  getSleepById,
  postSleep,
  putSleep,
  deleteSleep,
};
