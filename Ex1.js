"use strict";
// A. Create an array of strings
let tasks = [];
console.log("");
// B. Create a function to add a task in to the array
function addTask(task) {
    let y;
    tasks.push(task);
    console.log("=========== NEW TASK ===========");
    console.log('Task "' + task + '" inserted in the list');
    y = tasks.length;
    return y;
}
// C. Create a function to list all tasks
function listAllTasks() {
    console.log("");
    console.log("START: Items on list");
    console.log("");
    tasks.forEach(function (task) {
        console.log(task);
    });
    console.log("");
    console.log("END: Items on list");
    console.log("");
}
// D. Create a function to delete a task
function deleteTask(x) {
    let key = x;
    let index = tasks.indexOf(key, 0);
    if (index > -1) {
        tasks.splice(index, 1);
    }
    console.log("=========== TASK REMOVED ===========");
    console.log('Task "' + x + '" removed from the list');
    return tasks.length;
}
// Execution
console.log("Number of items:", addTask('This is our first task'));
console.log("Number of items:", addTask('This is our second task!!!'));
listAllTasks();
console.log("Number of items:", deleteTask('This is our second task!!!'));
listAllTasks();
