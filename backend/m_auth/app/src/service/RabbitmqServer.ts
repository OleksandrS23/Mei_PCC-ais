import { Connection, Channel, connect, Message } from "amqplib";

// export default class RabbitmqServer {
//   private conn: Connection;
//   private channel: Channel;
//   private queue = "users";

//   constructor(private uri: string) {}

//   async start(): Promise<void> {
//     this.conn = await connect(this.uri);
//     this.channel = await this.conn.createChannel();
//   }

//   async publishInQueue(queue: string, message: string) {
//     console.log(this.channel);
//     return this.channel.sendToQueue(queue, Buffer.from(message));
//   }

//   async consume(callback: (message: Message) => void) {
//     return this.channel.consume(this.queue, (message) => {
//       callback(message);
//       this.channel.ack(message);
//     });
//   }
// }

export default function RabbitmqServer() {}
