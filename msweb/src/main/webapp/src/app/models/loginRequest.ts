export class LoginRequest {
    constructor(
        public email : string,
        public motDePasse?: string,
        public rememberMe ?: boolean
    ){}
}
