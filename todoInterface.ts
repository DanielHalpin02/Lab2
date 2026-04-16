// File todoInterface
// Write the interface for class Todo. It must have:
// - An array of strings as a property.
// - Method for adding task where will receive a string, doesn't return anything.
// - Method for listing all task in the console, doesn't return anything.
// - Method for delete a task where will receive a string, doesn't return anything.// 
// - You will need to export the inferface so it is available for import elsewhere.

export interface todoInterface {
    tasks: Array<string>;
    addTask(x: string): number;
    listAllTasks():void;
    deleteTask(x: string): number;
}