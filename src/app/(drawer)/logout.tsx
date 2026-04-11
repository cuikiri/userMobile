import { logoutRequest } from '@/modules/login/login.reducer';
import { useRouter } from 'expo-router';
import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';

export default function () {
  const account = useSelector((state: any) => state.account?.account);
  const dispatch = useDispatch();
  const router = useRouter();

  dispatch(logoutRequest());
  
  // Redireciona se já estiver logado
  useEffect(() => {
    if (!account) {
      router.push('/(auth)'); // Ajuste o caminho conforme sua estrutura
    }
  }, [account]);
  
  return ('');
}