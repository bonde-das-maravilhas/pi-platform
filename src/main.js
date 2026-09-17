import http from 'http';

const servidor = http.createServer((req,res) => {  
	res.writeHead(200, { 'Content-Type': 'text/plain' });  
	res.end('Olá, você');
});

servidor.listen(3000, () => {  
	console.log('ESSA POHA TA FUNCIONANDO FINALMENTE http://localhost:3000');
});