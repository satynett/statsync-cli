// We use 'export' so other files can borrow this blueprint later!
export interface Bed {
    id: number | string;
    isAvailable: boolean;
}

export interface Patient {
    id: string;
    name: string;
    assignedBedId?: number | string; // The '?' means they might not have a bed yet!
}