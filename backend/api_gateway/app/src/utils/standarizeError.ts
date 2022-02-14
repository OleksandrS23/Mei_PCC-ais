import { Response } from 'express'


class ApplicationError {

  return(res, code, message){
    return res.status(code).json({Message: message}).end();
  }

   handle(res: Response,code: Number, message = "") {
      //personalized error
      if(message != '')
        this.return(res,code,message)

      switch (code) {
        case 400:
          this.return(res, 400,"Bad Request")
          break;
        case 401:
          this.return(res, 401,"Unauthorized")
          break;
        case 404:
          this.return(res, 404,"Not Found")
          break;
        case 500:
          this.return(res, 500,"Internal Server Error")
          break;
        
      
        default:
          this.return(res, 500,"Internal Server Error")
          break;
      }
   }
}


export default new ApplicationError()