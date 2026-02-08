import mongoose from 'mongoose';

const explanationSchema=new mongoose.Schema({
    code:{
        type:String,
        required:true,
    },
    language:{
        type:String,
        required:true,
    },
    explanation:{
        type:String,
        required:true,
    }

},
{
 timestamps:true,
}
);
const Explanation= mongoose.model("Explanation",explanationSchema);
export default Explanation;