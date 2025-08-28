import React from 'react'
import Head from 'next/head'
import Image from 'next/image'
import styles from '../styles/Home.module.css'
import { FaCloudUploadAlt } from "react-icons/fa";
import axios from "axios"

export default class Layout extends React.Component {
  constructor(props){
    super(props)

    this.state = {
      uploadedFile: '',
      contentType: ''
    }

    this.uploadFile = this.uploadFile.bind(this)
  }

  async uploadFile(event){
    console.log(event.target.files)
    var selectedFiles = event.target.files
    var selectedFile = selectedFiles[0]

    var fileData = new FormData();
    fileData.append("File", selectedFile)
    fileData.append("Timestamp", selectedFile.lastModifiedDate)
    fileData.append("Filename", selectedFile.name)
    fileData.append("Size", selectedFile.size)
    fileData.append("Type", selectedFile.type)

    await axios.put('/api/upload',fileData)
      .then((res) => {
        console.log("Google Cloud File ",res.data.data)  
        this.setState({
          uploadedFile: res.data.data.mediaLink,
          contentType: res.data.data.contentType
        })      

      }).catch((error) => {
        console.log("Google Cloud Error ",error)
      })
    
  }

  render(){
     return (
      <div className={styles.container}>
        <Head>
          <title>Create Next App</title>
          <meta name="description" content="Firebase Uploader" />
          <link rel="icon" href="/favicon.ico" />
        </Head>

        <main className={styles.main}>
          <div className={styles.uploadContainer}>
            <div className={styles.uploaderBackground}>
              <div 
                className={styles.uploadSymbol}
                
              >
                <span className={styles.uploadIcon}>
                  <FaCloudUploadAlt 
                    style={{ fontSize: '42px', color: 'blue' }}
                  />
                </span>
                <span className={styles.uploadDirect}>
                  Click to Uploads
                </span>
              </div>
              <input 
                onChange={this.uploadFile}
                className={styles.uploader}
                type="file"  
                multiple
              />
            </div>
          </div>

          <div className={styles.uploadViewer}>
            {
              this.state.contentType === "video/mp4"
              ? <video className={styles.videoDisplay} controls>
                  <source src={this.state.uploadedFile} type="video/mp4" />
                </video>
              : <img className={styles.imageDisplay}
                  src={this.state.uploadedFile} 
                />
            }
          </div>
        </main>

        <footer className={styles.footer}>
         
        </footer>
      </div>
    )
  }
}
 
