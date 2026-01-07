import { Body, Param, Injectable} from '@nestjs/common'
import { CreateCrudDTO } from './dto/create-crud.dto';

export interface CreateUserDTO{
    id: number,
    name: string,
    age: number
}



@Injectable()
export class CrudService {

    private users: CreateUserDTO[] = [];

    getAll() {
        try {
            return this.users;
        }
        catch (err) {
            console.log(err)
        }
    }

    createUser(@Body() body: CreateUserDTO) {
        try {
            
            const user = {...body,id: this.users.length+1}
            console.log(user)
            this.users.push(user)
            return { 'message': `user added successfully` }
        } catch (err) {
            console.log(err)
        }

    }

    getUserById(@Param('id') id: number) {
        try {
            const user = this.users.find(user => +user.id === +id);

            if (!user) {
                return "user not found"
            }

            return user;
        }
        catch (err) {
            console.log(err)
        }


    }

    updateuser(@Param('id') id: number, @Body() updateUserDTO: CreateUserDTO) {
        try {
            const userIdx = this.users.findIndex(user => +user.id === +id);

            if (userIdx===-1) {
                return "user not found";
            }

        const updatedUser = { ...this.users[userIdx], ...updateUserDTO };
        this.users[userIdx] = updatedUser;
        return updatedUser
        }
        catch (err) {
            console.log(err)
        }
    }

    deleteUser(@Param('id') id: number) {
        try {
            this.users = this.users.filter(user => +user?.id !== +id);
            return "user deleted successfully";
        }
        catch (err) {
            console.log(err)
        }
    }
}