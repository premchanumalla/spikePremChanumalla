import { Meteor } from 'meteor/meteor';
import { Names } from '../imports/api/names';
 
Meteor.publish('names', function () {
  return Names.find();
});
 
Meteor.methods({
  async 'names.add'(name) {
    await Names.insertAsync({ name });
  }
});
