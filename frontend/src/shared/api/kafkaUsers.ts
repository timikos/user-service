import { baseUrl, endpoints, ports } from "shared/constants/urls";

export async function sendMessages(body: { ws: boolean } ) {
  try {
    const response = await fetch(`${baseUrl}:${ports.NGINX}${endpoints.kafkaSendMassage}`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(body) 
    });
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
  
    const data = await response.json();
    
    return data;
  } catch (error) {
    console.error('Error fetching data:', error);
  }
}