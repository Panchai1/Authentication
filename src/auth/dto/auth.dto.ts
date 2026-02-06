import { IsEmail, IsNotEmpty, IsString, MinLength } from 'class-validator'; 

export class AuthDto { 
    @IsEmail({}, { message: 'รูปแบบอีเมลไม่ถูกต้อง' }) 
    @IsNotEmpty({ message: 'กรุณากรอกอีเมล' })
    email: string; 


    @IsString({ message: 'รหัสผ่านต้องเป็นตัวอักษร' })
    @IsNotEmpty() 
    @MinLength(8, { message: 'รหัสผ่านต้องยาวอย่างน้อย 8 ตัวอักษร' }) 
    password: string; 

} 