export const asyncWrapper=(controllerFn)=>{
    return async(req ,res ,next)=>{
        try {
            await controllerFn(req,res,next)
        } catch (error) {
            console.log("hiiii");
            
            next(error)
        }
    }
}