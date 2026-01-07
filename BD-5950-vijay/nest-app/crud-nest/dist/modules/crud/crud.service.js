"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.CrudService = void 0;
const common_1 = require("@nestjs/common");
let CrudService = class CrudService {
    users = [];
    getAll() {
        try {
            return this.users;
        }
        catch (err) {
            console.log(err);
        }
    }
    createUser(body) {
        try {
            const user = { ...body, id: this.users.length + 1 };
            console.log(user);
            this.users.push(user);
            return { 'message': `user added successfully` };
        }
        catch (err) {
            console.log(err);
        }
    }
    getUserById(id) {
        try {
            const user = this.users.find(user => +user.id === +id);
            if (!user) {
                return "user not found";
            }
            return user;
        }
        catch (err) {
            console.log(err);
        }
    }
    updateuser(id, updateUserDTO) {
        try {
            const userIdx = this.users.findIndex(user => +user.id === +id);
            if (userIdx === -1) {
                return "user not found";
            }
            const updatedUser = { ...this.users[userIdx], ...updateUserDTO };
            this.users[userIdx] = updatedUser;
            return updatedUser;
        }
        catch (err) {
            console.log(err);
        }
    }
    deleteUser(id) {
        try {
            this.users = this.users.filter(user => +user?.id !== +id);
            return "user deleted successfully";
        }
        catch (err) {
            console.log(err);
        }
    }
};
exports.CrudService = CrudService;
__decorate([
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", void 0)
], CrudService.prototype, "createUser", null);
__decorate([
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], CrudService.prototype, "getUserById", null);
__decorate([
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, Object]),
    __metadata("design:returntype", void 0)
], CrudService.prototype, "updateuser", null);
__decorate([
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", void 0)
], CrudService.prototype, "deleteUser", null);
exports.CrudService = CrudService = __decorate([
    (0, common_1.Injectable)()
], CrudService);
//# sourceMappingURL=crud.service.js.map