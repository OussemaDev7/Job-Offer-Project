export class Candidate {
    state: unknown;
    constructor(
        public id? : number,
        public firstName? : string,
        public lastName? : string,
        public email? : string,
        public password? : string,
        public phoneNumber? : number,
        public address? : string
    ){}
    
}