interface Car {
  _id: string;
  model: string;
  type: string;
  plate: string;
  year: number;
  image?: string;
  user?: {
    user: string;
  };
  messages?: {
    sender: string;
    content: string;
    timestamp: string;
  }[];
}
export default Car;
