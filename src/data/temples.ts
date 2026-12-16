export type Temple = {
  id: string; name: string; place: string; tagline: string;
  image: string; category: string; duration: string;
};
export const temples: Temple[] = [
  {
    id: "kashi", name: "Kashi Vishwanath", place: "Varanasi, Uttar Pradesh",
    tagline: "The eternal city and the abode of Shiva",
    image: "https://images.unsplash.com/photo-1561361513-2d000a50f0dc?w=1000",
    category: "Jyotirlinga", duration: "Preview"
  },
  {
    id: "mantralaya", name: "Mantralayam", place: "Kurnool, Andhra Pradesh",
    tagline: "The sacred abode of Sri Raghavendra Swamy",
    image: "https://images.unsplash.com/photo-1606293926075-69a00db0b9a4?w=1000",
    category: "Pilgrimage", duration: "Preview"
  },
  {
    id: "hampi", name: "Virupaksha Temple", place: "Hampi, Karnataka",
    tagline: "A living temple in the heart of Vijayanagara",
    image: "https://images.unsplash.com/photo-1600100397608-f010b1c0b9a4?w=1000",
    category: "Heritage", duration: "Preview"
  }
];