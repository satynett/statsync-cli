import { Bed,Patient } from "./model";
import * as fs from 'fs';


export let hospitalBeds: Bed[] = [
    {id: 1 , isAvailable: true},
    {id: 2 , isAvailable: true}
];
export let oxygenLevel: number = 100;

if(fs.existsSync('storage.json')){
    const data = fs.readFileSync('storage.json', 'utf8');
    const parsedData = JSON.parse(data);

    hospitalBeds = parsedData.beds;
    oxygenLevel = parsedData.oxygen;
}



function saveHospitalData(): void {
    try{
        const dataToSave = {
        beds: hospitalBeds,
        oxygen: oxygenLevel
    };
    const dataString = JSON.stringify(dataToSave, null, 2); 
    fs.writeFileSync('storage.json', dataString);
    console.log("Data saved successfully!");
    }  
    catch(error){
        console.error("CRITICAL ERROR: Could not save to disk!", error);
        console.log("The hospital remains open, but records are NOT updated.");
    }
}



export function admitPatient(patientName: String): void{
    if(oxygenLevel < 10){
        console.log("Alert!!!  Oxygen level is completely depleted...");
        return;
    }
    if (!patientName || patientName.trim().length === 0) {
        console.log("Error: You must provide a valid patient name.");
        return;
    }


    for(let i = 0; i<hospitalBeds.length ; i++){
        const bed = hospitalBeds[i];

        if(bed.isAvailable === true){
            console.log("admitting patient " + patientName + "at bed number: " + i);
            bed.isAvailable = false;
            oxygenLevel = oxygenLevel - 10;
            //Save the state after the change
            saveHospitalData();
            return;
        }
    }
    console.log("Sorry, no bed available right now for " + patientName);
}
