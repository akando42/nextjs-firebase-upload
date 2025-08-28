import {Storage} from '@google-cloud/storage';
import formidable from 'formidable';
import fs from 'fs'

const bucketName = 'hotspots-hanoi'; 
const key_obj = JSON.parse(fs.readFileSync('secret_key.json', 'utf8'))
const storage = new Storage(key_obj);

export const config = {
  api: {
    bodyParser: false,
  },
}

export default async function handler(req, res) {
  
  const {query,method,} = req;

  let form = new formidable.IncomingForm()
  form.keepExtensions = true;
  form.options.maxFileSize = 10000 * 1024 * 1024;

  switch (method){
    case "GET":
      try {
        let [metadata] = await storage.bucket(bucketName).getMetadata();
        res.status(200).json({
            success: true,
            message: 'SUCCESS',
            data: metadata,
            key: key_obj
        })  
      } catch(error) {
        res.status(200).json({
            success: false,
            error: error,
            message: 'FAIL to ACCESS BUCKET'
        })  
      }
      break;

    case "PUT":
      let fileName, fileListingName, fileSize, timeStamp, type

      form.parse(req, async function(err, fields, file){
        if(err){
          res.status(400).json({
            success: false, 
            message: `ERROR parsing FORM \n ${err}`
          })
        }

        fileName = file.File.originalFilename
        fileSize = file.File.size
        timeStamp = fields.Timestamp
        fileListingName = fields.Filename
        type = fields.Type

        const options = {
          destination: `${fileListingName}`
        };

        let [response] = await storage.bucket(bucketName).upload(file.File.filepath, options)
        res.status(200).json({
            success: true, 
            data: response.metadata
        })
      })
      break;
  }


}