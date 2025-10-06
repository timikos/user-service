import { Dispatch, SetStateAction } from "react";
import { baseUrl, endpoints, ports } from "shared/constants/urls";
import { User } from "shared/types/interfaces";

const activePort = ports.BACKEND_USER; 

export async function getUsersRedis() {
  try {
    const response = await fetch(`${baseUrl}:${activePort}${endpoints.userRedis.get}`, {
        method: 'GET',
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

export async function getUsersPostgres() {
  try {
    const response = await fetch(`${baseUrl}:${activePort}${endpoints.userDb.get}`, {
        method: 'GET',
        headers: {
          'Access-Control-Allow-Origin': '*',
          'Access-Control-Allow-Methods': 'POST, GET, OPTIONS, DELETE',
          'Access-Control-Allow-Headers': 'Authorization, Content-Type, X-Requested-With',
          'Access-Control-Expose-Headers': 'Authorization, Content-Type, X-Requested-With',
          'Access-Control-Allow-Credentials': 'true'
        }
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

export async function getListMongo() {
  try {
    const response = await fetch(`${baseUrl}:${activePort}${endpoints.mongo.get}`, {
        method: 'GET',
        // headers: {
        //   'Access-Control-Allow-Origin': '*',
        //   'Access-Control-Allow-Methods': 'POST, GET, OPTIONS, DELETE',
        //   'Access-Control-Allow-Headers': 'Authorization, Content-Type, X-Requested-With',
        //   'Access-Control-Expose-Headers': 'Authorization, Content-Type, X-Requested-With',
        //   'Access-Control-Allow-Credentials': 'true'
        // }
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

export async function addUserRedis(body: User, setIsLoading: Dispatch<SetStateAction<boolean>> ) {
  try {
    setIsLoading(true)
    const response = await fetch(`${baseUrl}:${activePort}${endpoints.userRedis.add}`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(body) 
    });
    if (!response.ok) {
        setIsLoading(false)
      throw new Error(`HTTP error! status: ${response.status}`);
    }
  
    const data = await response.json();
    
    return data;
  } catch (error) {
    console.error('Error fetching data:', error);
  } finally {
        setIsLoading(false)
  }
}

export async function addUserPostgres(body: User, setIsLoading: Dispatch<SetStateAction<boolean>> ) {
  try {
    setIsLoading(true)
    const response = await fetch(`${baseUrl}:${activePort}${endpoints.userDb.add}`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(body) 
    });
    if (!response.ok) {
        setIsLoading(false)
      throw new Error(`HTTP error! status: ${response.status}`);
    }
  
    const data = await response.json();
    
    return data;
  } catch (error) {
    console.error('Error fetching data:', error);
  } finally {
        setIsLoading(false)
  }
}

export async function addUrlMongo(body: { url: string }, setIsLoading: Dispatch<SetStateAction<boolean>> ) {
  try {
    setIsLoading(true)
    const response = await fetch(`${baseUrl}:${activePort}${endpoints.mongo.add}`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(body) 
    });
    if (!response.ok) {
        setIsLoading(false)
      throw new Error(`HTTP error! status: ${response.status}`);
    }
  
    const data = await response.json();
    
    return data;
  } catch (error) {
    console.error('Error fetching data:', error);
  } finally {
        setIsLoading(false)
  }
}

export async function updateUserPostgres(id: string, body: User, setIsLoading: Dispatch<SetStateAction<boolean>>) {
  try {
    setIsLoading(true)
    const response = await fetch(`${baseUrl}:${activePort}${endpoints.userDb.update}/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(body) 
    });
    if (!response.ok) {
        setIsLoading(false);
      throw new Error(`HTTP error! status: ${response.status}`);
    }
  
    const data = await response.json();
  
    return data;
  } catch (error) {
    console.error('Error fetching data:', error);
  } finally {
    setIsLoading(false);
  }
}


export async function deleteUserPostgres(id: string, setIsLoading: Dispatch<SetStateAction<boolean>>) {
  try {
    setIsLoading(true)
    const response = await fetch(`${baseUrl}:${activePort}${endpoints.userDb.delete}/${id}`, {
        method: 'DELETE'
    });
    if (!response.ok) {
        setIsLoading(false);
      throw new Error(`HTTP error! status: ${response.status}`);
    }
  
    const data = await response.json();
  
    return data;
  } catch (error) {
    console.error('Error fetching data:', error);
  } finally {
    setIsLoading(false);
  }
}

export async function deleteAllUsersRedis(setIsLoading: Dispatch<SetStateAction<boolean>>) {
  try {
    setIsLoading(true)
    const response = await fetch(`${baseUrl}:${activePort}${endpoints.userRedis.deleteAll}`, {
        method: 'DELETE'
    });
    if (!response.ok) {
        setIsLoading(false);
      throw new Error(`HTTP error! status: ${response.status}`);
    }
  
    const data = await response.json();
  
    return data;
  } catch (error) {
    console.error('Error fetching data:', error);
  } finally {
    setIsLoading(false);
  }
}

export async function deleteAllUsersPostgres(setIsLoading: Dispatch<SetStateAction<boolean>>) {
  try {
    setIsLoading(true)
    const response = await fetch(`${baseUrl}:${activePort}${endpoints.userDb.deleteAll}`, {
        method: 'DELETE'
    });
    if (!response.ok) {
        setIsLoading(false);
      throw new Error(`HTTP error! status: ${response.status}`);
    }
  
    const data = await response.json();
  
    return data;
  } catch (error) {
    console.error('Error fetching data:', error);
  } finally {
    setIsLoading(false);
  }
}

export async function deleteAllUrlsMongo(setIsLoading: Dispatch<SetStateAction<boolean>>) {
  try {
    setIsLoading(true)
    const response = await fetch(`${baseUrl}:${activePort}${endpoints.mongo.deleteAll}`, {
        method: 'DELETE'
    });
    if (!response.ok) {
        setIsLoading(false);
      throw new Error(`HTTP error! status: ${response.status}`);
    }
  
    const data = await response.json();
  
    return data;
  } catch (error) {
    console.error('Error fetching data:', error);
  } finally {
    setIsLoading(false);
  }
}