import { Response } from 'express'


class ApplicationError {

  return(res, code, message){
    return res.status(code).json({Message: message}).end();
  }

   handle(res: Response,code: Number, message = "") {
      //personalized error
      if(message != '')
        return this.return(res,code,message)

      switch (code) {
        case 400:
          return this.return(res, 400,"Bad Request")
          break;
        case 401:
          return this.return(res, 401,"Unauthorized")
          break;
        case 404:
          return this.return(res, 404,"Not Found")
          break;
        case 500:
          return this.return(res, 500,"Internal Server Error")
          break;
        
      
        default:
          return this.return(res, 500,"Internal Server Error")
          break;
      }
   }
}


export default new ApplicationError()