export class CustomError extends Error {
  constructor(message, statuscode) {
    super(message);
    this.statuscode = statuscode;
  }
}
export class BadRequest extends CustomError {
  constructor(message) {
    super(message);
    this.statuscode = 400;
  }
}
export class NotFound extends CustomError {
  constructor(message) {
    super(message);
    this.statuscode = 404;
  }
}
export class Unauthenticated extends CustomError {
  constructor(message) {
    super(message);
    this.statuscode = 401;
  }
}
export class UnauthorizedError extends CustomError {
  constructor(message) {
    super(message);
    this.statuscode = 403;
  }
}
