export default class User {
    constructor(userId, email, name, password, role, profile) {
        this.userId = userId;
        this.email = email;
        this.name = name;
        this.password = password;
        this.role = role;
        this.profile = profile;
    }
}