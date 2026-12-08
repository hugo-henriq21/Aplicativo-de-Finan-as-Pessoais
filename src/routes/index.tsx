import App from './app.routes';
import Auth from './auth.routes'
import {BrowserRouter} from 'react-router-dom'

import { useAuth } from '../hooks/auth';

export default function Routes(){
    const { logged } = useAuth();

    return(
        <BrowserRouter>
                { logged ? <App/> : <Auth /> }
        </BrowserRouter>
    
    )
        
   
}