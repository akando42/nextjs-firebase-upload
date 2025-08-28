import {Storage} from '@google-cloud/storage';
import formidable from 'formidable';
import fs from 'fs'

const bucketName = 'hotspots-hanoi';  
const storage = new Storage({
  projectId: "hotspots-383005",
  credentials: {
    client_email: "hotspots-storage@hotspots-383005.iam.gserviceaccount.com",
    private_key: "-----BEGIN PRIVATE KEY-----\nMIIEvQIBADANBgkqhkiG9w0BAQEFAASCBKcwggSjAgEAAoIBAQCEzAYg6+JYU6Db\nWECSnNmV/UbqUa8UmY7dkSfRb1598/I2Ftz0MaS6y3yRumHGZ9cxLbzvRYNhDoRN\ndeGE2jgOemi/mr8iQPMbo/hNYWGBWNlHtKOQKaRS9rM8SLcsj3sfGz+RVnTyAIjF\nSRe0kRtHEKKpDpAoeSDKpYYV+nJ1S9KwfIPMloFZq9hMC8Wx864rPEb6/3EJuZ6f\npr6tuWk5hooavMxEuqOH5qJUYCP+4vB8hH/8twqCcbsZ7Gp7WsZ6b0r5QaiLrH4S\nm2NpI/BatpdzSGMTtbxHoyNEfd0Jks97/rvSRuHb0r3aB0gyHaEWj67BbboHBxNR\nxlppLZFnAgMBAAECggEACiiM4kRsTNZrRfj/yfD1FUV9NCjqEp8879N0fALTDYgb\n0KoG3luha5qfHYsbT9dn49hJJvXAOyxZnMIcoMWMQTgS8dYVsroy/qIx7EI7q7t1\ngsgDzqzcAaHjWLeCFgbZyimsi+K7UNUPbiWm8Kyi+gvNoM7Y4m4cC8E5IYHf8vuT\nXTEV98NTcjcfvBiY+cg4b57HcI6lb2dfWsX3ECQQCJiyQ1oOUx0ZNMqX8Qvs1ZFM\nal174LFCzKfbl7nVyQ4kPustR/mpNDKtu+utEk3LgkN+VjaREhA5Vw/fNsH4ZL7r\n7vSIoaW1leh58MHxWXYSN6DlainfWdxls3km/LZ7zQKBgQC6VJNT0pboA+2HahkL\n7wUOgQNJg/i/5VxM8R8Ms4JYL7Eb6o5Z2sOGCN8/fxVQSCBUPpDhHwuuRUjSJh7A\n0AorgdwDYsUlj5exTqsTwrsq9A7nFon8jjVEqChLKsK1oP2znj9+f2YutjRucMuq\nk7dsQurkXLlqMioFozgAqBCewwKBgQC2c0PdNuCgyccu6Jmj+TFvZFNBI3Cer1XU\ngC7nKmCk8VjPdTgeo7z1DH3vWXk9fmOHmo0rGCvvaPw58jGEpz0SwRZ74pXMuTQR\n5rUxzdZuRbaiqARrpZSjL8A3TuJzR2KGl2xSfaWh1yUaEAZN6ZhksG8tFk+wbDsE\nwJLpo79gjQKBgBRCmfplTY9QzgUJXkvT44LeOFNIDEYhVFXxaeThp+ya0vEsIepX\nRSdP06Z91P1zukAuxWYVEBoU4oQnLPTeKhzs89VSaglZga7/1M5DQEK9Ytlxs/NI\nKzaZ6jeyIJXLOYrMTC8e/ydZHH5duWeExE77P7sw8eBAMB2Iz9ASdiwtAoGBAIg7\nQvYfrtSANdkh1u7n9/Cr4bpmowXp99WnLN5w9x7SEzU82n2OV15GSJZ6oZu4DstH\nLJd8AfpO0t7VqAHb+i9Ru98fDimCNI4VTUB16OIH7dpASKS0S2saEZV6sn3PVJMY\n58okhZN1mP9/7aUpgh/U2f65hSE/f0YKIOiR2ylVAoGAGN+R1CLegW0j30DKjhgo\nCBJBAHtAtw0Yma3CPqNizAZsX5/qbf2TDdMJVlY2lEnQ98h4ZFQJ/6fYefoADExb\nm5zXKmKqQo+Dbs0xMShzSERp578y6Ld+VUmcC0pfsh7v9ygVMRovMdPhKcThDcgV\n2QyyOkNv9eyfkp+IIABTSGE=\n-----END PRIVATE KEY-----\n"
  }
});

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
            data: metadata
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