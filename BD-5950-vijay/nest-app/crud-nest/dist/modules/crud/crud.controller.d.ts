import { CrudService } from './crud.service';
import type { CreateUserDTO } from './crud.service';
export declare class CrudController {
    private readonly crudService;
    constructor(crudService: CrudService);
    getAllUsers(): CreateUserDTO[] | undefined;
    createUser(createUserDto: CreateUserDTO): {
        message: string;
    } | undefined;
    getUserById(id: string): CreateUserDTO | "user not found" | undefined;
    updateUser(id: string, updateUserDTO: CreateUserDTO): "user not found" | {
        id: number;
        name: string;
        age: number;
    } | undefined;
    deleteUser(id: string): "user deleted successfully" | undefined;
}
