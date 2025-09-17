export const users: User[] = [
    {id: 1, nombre:'Aaron', email: 'aaronhenao27@gmail.com', password:'hola' }
];

export class User{
    constructor(
        public id: number,
        public nombre: string,
        public email: string,
        public password: string
    ){}
}