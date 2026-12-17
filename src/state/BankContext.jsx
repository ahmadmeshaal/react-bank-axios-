import{createContext,useContext,useEffect,useState}from'react';import client from'../api/client.js';
const BankContext=createContext(null);
export function BankProvider({children}){
 const[accounts,setAccounts]=useState([]);const[loading,setLoading]=useState(true);const[error,setError]=useState('');
 async function loadAccounts(){try{const response=await client.get('/accounts');setAccounts(response.data);setError('');}catch{setError('Could not load accounts. Is JSON Server running?');}finally{setLoading(false);}}
 useEffect(()=>{loadAccounts();},[]);
 async function addAccount(account){const response=await client.post('/accounts',account);setAccounts(old=>[...old,response.data]);}
 async function deleteAccount(id){await client.delete(`/accounts/${id}`);setAccounts(old=>old.filter(a=>String(a.id)!==String(id)));}
 return <BankContext.Provider value={{accounts,loading,error,addAccount,deleteAccount}}>{children}</BankContext.Provider>;
}
export function useBank(){const value=useContext(BankContext);if(!value)throw new Error('Use this hook inside BankProvider');return value;}
