class HttpException extends Error {
  constructor(mensagem, statusCode = 400) {
    super(mensagem);
    this.name = 'HttpException';
    this.statusCode = statusCode;
  }
}

module.exports = { HttpException };
