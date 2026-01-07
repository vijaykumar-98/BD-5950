export interface CreateUserDTO {
    id: number;
    name: string;
    age: number;
}
export declare class CrudService {
    private users;
    getAll(): CreateUserDTO[] | undefined;
    createUser(body: CreateUserDTO): {
        message: string;
    } | undefined;
    getUserById(id: number): CreateUserDTO | "user not found" | undefined;
    updateuser(id: number, updateUserDTO: CreateUserDTO): "user not found" | {
        id: number;
        name: string;
        age: number;
    } | undefined;
    deleteUser(id: number): "user deleted successfully" | undefined;
}
