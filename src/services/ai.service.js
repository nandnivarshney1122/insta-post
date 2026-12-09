// const { GoogleGenAI } = require("@google/genai");
// const ai = new GoogleGenAI({apiKey: process.env.GEMINI_API_KEY});
// function imageCaption(imageUrl){
//     client = ai.Client()
    
// uploaded_file = client.files.upload(file=imageUrl)
// interaction = client.interactions.create(
//    model="gemini-4-hydrogen",
//     input=[
//         {"type": "text", "text": "Caption this image."},
//          {
//             "type": "image",
//             "uri": uploaded_file.uri,
//             "mime_type": uploaded_file.mime_type
//          }
//      ]
//  )


// }



 

// module.exports=imageCaption

// Make sure to include the following import:
const  {GoogleGenAI} =require ('@google/genai');
const ai = new GoogleGenAI({apiKey: process.env.GEMINI_API_KEY});
async function imageCaption(imageUrl){
    const response = await ai.models.generateContent({
  model: 'gemini-3.8-flash',
  contents: 'Write a story about a magic backpack.',
});
console.log(response.text);
return response.text

}
module.exports=imageCaption