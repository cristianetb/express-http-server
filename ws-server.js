import { WebSocketServer } from 'ws';
import{readFileSync, writeFileSync} from 'fs';

const wss = new WebSocketServer({ port: 8080 });

wss.on('connection', function connection(ws) {

    console.log('nova paretida iniciada')

    let randomNumber = Math.floor(101*Math.random())

    let playerName

  ws.on('error', console.error);

  ws.on('message', function message(data) {
    const message = JSON.parse(data)
    
    // console.log('received: %s', data);

    if(data.toString()=== "buscar jogadores")
        try {
            const fileBuffer = readFileSync('./data.json')
            const fileText = fileBuffer.toString()
            // const fileData = JSON.parse(fileText)
        
            ws.send(fileText)
        
          } catch (error) {
              console.log(error)
              res.status(500).send("Internal server error")
          }
        

  ws.on('close', () => {
    console.log('conexão encerrada')
  })

//   ws.send('something');
});

console.log('ultima linha do arquivo demo.js')