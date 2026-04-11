import { dadosPessoaisByUserRequest } from '@/modules/entities/user/dados-pessoais/dados-pessoais.reducer';
import { useFocusEffect, useRouter } from 'expo-router';
import { useCallback, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';



import DadosPessoaisScreen from '@/modules/entities/user/dados-pessoais/dados-pessoais-screen';

export default function () {
    const dispatch = useDispatch();
    const router = useRouter(); // Hook do Expo Router

    const { 
        dadosPessoaisDecision, 
    } = useSelector((state: any) => state.dadosPessoais);

    const fetchDadosPessoaisByUser = useCallback(() => {
        dispatch(dadosPessoaisByUserRequest());
    }, [dispatch]);

    // Efeito ao focar na tela ou quando a entidade muda
    useFocusEffect(
      useCallback(() => {
        fetchDadosPessoaisByUser();
      }, [fetchDadosPessoaisByUser])
    );
    
    useEffect(() => {
        if (dadosPessoaisDecision.multiPersonalData == false) {
            router.push({
                pathname: '/(drawer)/(personal-data)/[personalId]/edit',
                params: { personalId: dadosPessoaisDecision.dadosPessoaisId }
          })
        }
    }, [dadosPessoaisDecision]);

    return (
        <DadosPessoaisScreen/>
    );
    
}