import Explanation from "../models/Explanation.js";

/**
 * @desc Get explanation history
 * @route GET api/history
 * @access PUBLIC
 
*/


export const getHistory=async (req,res)=>{
  try{
     // Optional limit query (?limit=10)
    const limit=parseInt(req.query.limit) || 100;

    const history=await Explanation.find()
      .sort({createdAt:-1})
      .limit(limit);

      res.status(200).json({
          success:true,
          count:history.length,
          data:history,
      });

  }

  catch(error){
    console.error("History fetch error",error.message);
     res.status(500).json({
        success:false,
        message:"Failed to fetch History",
     });
  }
};