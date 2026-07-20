import * as readline from 'readline';
import { oxygenLevel,admitPatient,hospitalBeds } from './hospital';


const frontDesk = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})


// Our Hero: The Recursive Loop
function askCommand() {
    frontDesk.question("\nCommands: [admit] [status] [exit] [help] -> ", (command) => {
        
        switch (command.toLowerCase()) {
            case 'admit':
                frontDesk.question("Patient name: ", (name) => {
                    admitPatient(name);
                    askCommand(); // Loop back to the start!
                });
                break;

            case 'status':

                console.clear(); 
                console.log("--- HOSPITAL STATUS DASHBOARD ---");
                console.log(`Current Oxygen Level: ${oxygenLevel}%`);
                console.log("--- BED AVAILABILITY ---");
                console.table(hospitalBeds); 
                console.log("----------------------------------");

                console.log(`Oxygen: ${oxygenLevel} | Beds: ${hospitalBeds.length}`);
                askCommand(); // Loop back to the start!
                break;

            case 'exit':
                console.log("Closing hospital...");
                frontDesk.close();
                break;

            case 'help':
                console.log("I can admit patients, show status, or exit.");
                askCommand();
                break;   

            default:
                console.log("Unknown command!");
                askCommand(); // Loop back to the start!
        }
    });
}

// Start the hospital!
askCommand();