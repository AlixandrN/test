import { config } from 'dotenv';
import { createServer } from 'http';

config();

let PORT = process.env.PORT || 5000;

const server = createServer((req, res) => {
    res.end('Server is working...');
});

server.listen(PORT, () => {
    console.log(`Server started on PORT ${PORT}`);
});

console.log('HI!');
console.log('PORT: ', PORT);
