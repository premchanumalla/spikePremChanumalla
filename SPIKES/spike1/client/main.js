import { Meteor } from 'meteor/meteor';
import { Tracker } from 'meteor/tracker';
import { Names } from '../imports/api/names';
 
Meteor.subscribe('names');
 
document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('addBtn').addEventListener('click', () => {
    const name = document.getElementById('nameInput').value;
    Meteor.call('names.add', name);
    document.getElementById('nameInput').value = '';
  });
 
  Tracker.autorun(() => {
    const names = Names.find().fetch();
    document.getElementById('list').innerHTML =
      names.map(n => `<li>${n.name}</li>`).join('');
  });
});
