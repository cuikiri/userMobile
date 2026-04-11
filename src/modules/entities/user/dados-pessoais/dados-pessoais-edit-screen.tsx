import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useEffect, useRef, useState } from 'react';
import { ActivityIndicator, Text, View } from 'react-native';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import { useDispatch, useSelector } from 'react-redux';
import * as Yup from 'yup';

// Componentes Shared
import Form from '@/shared/components/form/jhi-form';
import FormButton from '@/shared/components/form/jhi-form-button';
import FormField from '@/shared/components/form/jhi-form-field';
import { useDidUpdateEffect } from '@/shared/util/use-did-update-effect';

// Importando Actions dos Slices RTK
import { EstadoCivilActions } from '@/modules/entities/config/estado-civil/estado-civil.reducer';
import { RacaActions } from '@/modules/entities/config/raca/raca.reducer';
import { ReligiaoActions } from '@/modules/entities/config/religiao/religiao.reducer';
import { TipoPessoaActions } from '@/modules/entities/config/tipo-pessoa/tipo-pessoa.reducer';
import { dadosPessoaisRequest, dadosPessoaisReset, dadosPessoaisUpdateRequest } from './dados-pessoais.reducer';

import styles from './dados-pessoais-styles';

// Schema de Validação
const validationSchema = Yup.object().shape({
  nome: Yup.string().required().min(1).max(20),
  sobreNome: Yup.string().required().min(1).max(50),
  pai: Yup.string().min(1).max(50),
  mae: Yup.string().required().min(1).max(50),
  telefone: Yup.string().min(8).max(20),
  celular: Yup.string().required().min(8).max(20),
  whatsapp: Yup.string().min(8).max(20),
  email: Yup.string().required().min(9).max(50),
  tipoPessoa: Yup.mixed().required(),
  estadoCivil: Yup.mixed().required(),
  raca: Yup.mixed().required(),
  religiao: Yup.mixed().required(),
});

const formValueToEntity = (value: any) => {
  const entity = {
    id: value.id ?? null,
    nome: value.nome ?? null,
    sobreNome: value.sobreNome ?? null,
    pai: value.pai ?? null,
    mae: value.mae ?? null,
    telefone: value.telefone ?? null,
    celular: value.celular ?? null,
    whatsapp: value.whatsapp ?? null,
    email: value.email ?? null,
    tipoPessoa: value.tipoPessoa ? { id: value.tipoPessoa } : null,
    estadoCivil: value.estadoCivil ? { id: value.estadoCivil } : null,
    raca: value.raca ? { id: value.raca } : null,
    religiao: value.religiao ? { id: value.religiao } : null,
    foto: value.foto ? fotoValueToEntity(value) : null,
  };
  //entity.tipoPessoa = value.tipoPessoa ? { id: value.tipoPessoa } : null;
  //entity.estadoCivil = value.estadoCivil ? { id: value.estadoCivil } : null;
  //entity.raca = value.raca ? { id: value.raca } : null;
  //entity.religiao = value.religiao ? { id: value.religiao } : null;
  //entity.foto = value.foto ? { id: value.foto } : null;
  return entity;
};

// convenience methods for customizing the mapping of the entity to/from the form value
const entityToFormValue = (value: any) => {
  console.log('entityToFormValue -> ', value);
  if (!value) {
    return {};
  }
  return {
    id: value.id ?? null,
    nome: value.nome ?? null,
    sobreNome: value.sobreNome ?? null,
    pai: value.pai ?? null,
    mae: value.mae ?? null,
    telefone: value.telefone ?? null,
    celular: value.celular ?? null,
    whatsapp: value.whatsapp ?? null,
    email: value.email ?? null,
    tipoPessoa: value.tipoPessoa && value.tipoPessoa.id ? value.tipoPessoa.id : null,
    estadoCivil: value.estadoCivil && value.estadoCivil.id ? value.estadoCivil.id : null,
    raca: value.raca && value.raca.id ? value.raca.id : null,
    religiao: value.religiao && value.religiao.id ? value.religiao.id : null,
    foto: value.foto && value.foto.id ? value.foto.conteudo : null,
    fotoId: value.foto && value.foto.id ? value.foto.id : null,
    fotoContentType: value.foto && value.foto.id ? value.foto.conteudoContentType : null,
  };
};

const fotoValueToEntity = (value: any) => {
  const entity = {
    id: value.fotoId ?? null,
    conteudo: value.foto ?? null,
    conteudoContentType: value.fotoContentType ?? null,
  };
  return entity;
};

function DadosPessoaisEditScreen() {
  const dispatch = useDispatch();
  const router = useRouter();
  const { personalId: entityId } = useLocalSearchParams(); // Pega o ID da rota [id].js ou query
  const isNewEntity = (entityId === 'undefined');

  const [error, setError] = useState('');
  const [formValue, setFormValue] = useState(null);

  // Seletores RTK
  const { dadosPessoais, fetchingOne, updating, errorUpdating, updateSuccess } = useSelector((state: any) => state.dadosPessoais);
  const { tipoPessoaList } = useSelector((state: any) => state.tipoPessoas);
  const { estadoCivilList } = useSelector((state: any) => state.estadoCivils);
  const { racaList } = useSelector((state: any) => state.racas);
  const { religiaoList } = useSelector((state: any) => state.religiaos);
  var foto = {};

  // Refs para navegação de foco nos inputs
  const formRef = useRef<any>(null);
  const nomeRef =useRef<any>(null);
  const sobreNomeRef = useRef<any>(null);
  // ... crie as outras conforme necessário
  const paiRef = useRef<any>(null);
  const maeRef = useRef<any>(null);
  const telefoneRef = useRef<any>(null);
  const celularRef = useRef<any>(null);
  const whatsappRef = useRef<any>(null);
  const emailRef = useRef<any>(null);
  const tipoPessoaRef = useRef<any>(null);
  const estadoCivilRef = useRef<any>(null);
  const racaRef = useRef<any>(null);
  const religiaoRef = useRef<any>(null);
  const fotoRef = useRef<any>(null);
  const fotoContentTypeRef = useRef<any>(null);

  // 1. Carregar dados da entidade e listas relacionadas
  useEffect(() => {
    if (!isNewEntity) {
      dispatch(dadosPessoaisRequest({ dadosPessoaisId: entityId }));
    } else {
      dispatch(dadosPessoaisReset());
    }
    const options = { page: 0, sort: 'id,asc', size: 20 }
    // Busca listas para os selects
    dispatch(TipoPessoaActions.tipoPessoaAllRequest(options));
    dispatch(EstadoCivilActions.estadoCivilAllRequest(options));
    dispatch(RacaActions.racaAllRequest(options));
    dispatch(ReligiaoActions.religiaoAllRequest(options));
  }, [entityId, isNewEntity, dispatch]);

  // 2. Montar o valor inicial do formulário
  useEffect(() => {
    if (isNewEntity) {
      setFormValue(entityToFormValue({}));
    } else if (!fetchingOne && dadosPessoais) {
      setFormValue(entityToFormValue(dadosPessoais));
    }
  }, [dadosPessoais, fetchingOne, isNewEntity, tipoPessoaList, racaList, estadoCivilList, religiaoList]);

  // 3. Lógica pós-update (Sucesso ou Erro)
  useDidUpdateEffect(() => {
    if (!updating) {
      if (errorUpdating) {
        setError(errorUpdating?.detail || 'Something went wrong updating the entity');
      } else if (updateSuccess) {
        setError('');
        // Redireciona para o detalhe ou volta
        if (isNewEntity) {
           router.replace(`/(drawer)/(personal-data)/${dadosPessoais?.id}`);
        } else {
           router.back();
        }
      }
    }
  }, [updateSuccess, errorUpdating, updating]);

  const onSubmit = (data: any) => {
    // RTK: Envia no payload o objeto transformado
    dispatch(dadosPessoaisUpdateRequest(formValueToEntity(data) 
    ));
  };

  if (fetchingOne && !isNewEntity) {
    return (
      <View style={styles.loading}><ActivityIndicator size="large" /></View>
    );
  }

  return (
    <View style={styles.container}>
      <KeyboardAwareScrollView
        enableResetScrollToCoords={false}
        testID="dadosPessoaisEditScrollView"
        keyboardShouldPersistTaps="handled"
        keyboardDismissMode="on-drag"
        contentContainerStyle={styles.paddedScrollView}
      >
        {!!error && <Text style={styles.errorText}>{error}</Text>}
        {formValue && (
          <Form initialValues={formValue} validationSchema={validationSchema} onSubmit={onSubmit} ref={formRef}>
            <FormField
              name="foto"
              ref={fotoRef}
              placeholder="Enter Conteudo"
              testID="fotoInput"
              inputType="image-camera"
              onSubmitEditing={() => fotoContentTypeRef.current?.focus()}
            />
            <FormField
              name="fotoContentType"
              ref={fotoContentTypeRef}
              inputType="text"
              autoCapitalize="none"
              display= "none"
            />
            <FormField
              name="fotoId"
              ref={fotoContentTypeRef}
              inputType="text"
              autoCapitalize="none"
              display= "none"
            />
            <FormField
              name="nome"
              ref={nomeRef}
              label="Nome"
              placeholder="Enter Nome"
              testID="nomeInput"
              inputType="text"
              autoCapitalize="none"
              onSubmitEditing={() => sobreNomeRef.current?.focus()}
            />
            <FormField
              name="sobreNome"
              ref={sobreNomeRef}
              label="Sobre Nome"
              placeholder="Enter Sobre Nome"
              testID="sobreNomeInput"
              inputType="text"
              autoCapitalize="none"
              onSubmitEditing={() => paiRef.current?.focus()}
            />
            <FormField
              name="pai"
              ref={paiRef}
              label="Pai"
              placeholder="Enter Pai"
              testID="paiInput"
              inputType="text"
              autoCapitalize="none"
              onSubmitEditing={() => maeRef.current?.focus()}
            />
            <FormField
              name="mae"
              ref={maeRef}
              label="Mae"
              placeholder="Enter Mae"
              testID="maeInput"
              inputType="text"
              autoCapitalize="none"
              onSubmitEditing={() => telefoneRef.current?.focus()}
            />
            <FormField
              name="telefone"
              ref={telefoneRef}
              label="Telefone"
              placeholder="Enter Telefone"
              testID="telefoneInput"
              inputType="text"
              autoCapitalize="none"
              onSubmitEditing={() => celularRef.current?.focus()}
            />
            <FormField
              name="celular"
              ref={celularRef}
              label="Celular"
              placeholder="Enter Celular"
              testID="celularInput"
              inputType="text"
              autoCapitalize="none"
              onSubmitEditing={() => whatsappRef.current?.focus()}
            />
            <FormField
              name="whatsapp"
              ref={whatsappRef}
              label="Whatsapp"
              placeholder="Enter Whatsapp"
              testID="whatsappInput"
              inputType="text"
              autoCapitalize="none"
              onSubmitEditing={() => emailRef.current?.focus()}
            />
            <FormField
              name="email"
              ref={emailRef}
              label="Email"
              placeholder="Enter Email"
              testID="emailInput"
              inputType="text"
              autoCapitalize="none"
            />
            <FormField
              name="tipoPessoa"
              inputType="select-one"
              ref={tipoPessoaRef}
              listItems={tipoPessoaList}
              listItemLabelField="codigo"
              label="Tipo Pessoa"
              placeholder="Select Tipo Pessoa"
              testID="tipoPessoaSelectInput"
            />
            <FormField
              name="estadoCivil"
              inputType="select-one"
              ref={estadoCivilRef}
              listItems={estadoCivilList}
              listItemLabelField="codigo"
              label="Estado Civil"
              placeholder="Select Estado Civil"
              testID="estadoCivilSelectInput"
            />
            <FormField
              name="raca"
              inputType="select-one"
              ref={racaRef}
              listItems={racaList}
              listItemLabelField="codigo"
              label="Raca"
              placeholder="Select Raca"
              testID="racaSelectInput"
            />
            <FormField
              name="religiao"
              inputType="select-one"
              ref={religiaoRef}
              listItems={religiaoList}
              listItemLabelField="codigo"
              label="Religiao"
              placeholder="Select Religiao"
              testID="religiaoSelectInput"
            />

            <FormButton title={'Save'} testID={'submitButton'} />
          </Form>
        )}
      </KeyboardAwareScrollView>
    </View>
  );
}

export default DadosPessoaisEditScreen;
