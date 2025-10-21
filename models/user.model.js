import mongoose from 'mongoose';


const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'User Name is required'],
        trim: true,
        minLength: 2,
        maxLength: 30,
    },
    email: {
        type: String,
        required:[ true, "User Email is required"],
        unique: true,
        trim: true,
        lowerCase: true,
        minLength: 5,
        maxLength: 200,
        match: /.+\@.+\..+/ // Regex to validate email format
    },
    password:{
        type: String,
        required: true,
        minLength: 6,
}
},

{ timestamps: true
    
});




const User = mongoose.model("User", userSchema);
export default User;