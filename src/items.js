// Dummy mock data (nollautuu aina kun käynnistää sovelluksen)
const items = [
  {id: 1, name: 'Apple'},
  {id: 2, name: 'Banana'},
  {id: 3, name: 'Cherry'},
];

const getItems = (req, res) => {
  res.json(items);
};

const getItemById  = (req, res) => {
  console.log('Get a new item id:', req.params.id);
  const itemFound = items.find(item => item.id == req.params.id);
  if (itemFound) {
    res.json(itemFound);
  } else {
    res.status(404).json({message: 'Item not found'});
  }
};

const putItemById = (req, res) => {
  const id = Number(req.params.id);
  console.log('Update new item id:', id);
  const itemFound = items.find(item => item.id == id);
  if(!itemFound) {
    res.status(404).json({message: 'Item not found'});
  }  else {
      itemFound.name = req.body.name;
      res.json({message: 'Item updated successfully'});
    }
  };

  const deleteItemById = (req, res) => {
  const id = Number(req.params.id);
  console.log('Delete item id:', id);
  const itemIndex = items.findIndex(item => item.id === id);
  if (itemIndex == -1) {
    res.status(404).json({message: 'Item not found'});
  } else {
    items.splice(itemIndex, 1);
    res.json({message: 'Item deleted succesfully'});
  }
};

const postNewItem = (req, res) => {
  console.log('Add item request body', req.body);
  const newId = items.length > 0 ? items[items.length - 1].id + 1 : 1;
  if (!req.body.name) {
    return res.status(400).json({message: 'Name is required'});
  } else {
    req.body.id = newId;
    items.push(req.body);
    res.status(201).json({message: 'New item added successfully', item: newId, name: req.body.name
    });
  }
};

export {getItems, getItemById, putItemById, deleteItemById, postNewItem};

