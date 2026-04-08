import { createStackNavigator } from '@react-navigation/stack';

// import screens
// jhipster-react-native-navigation-import-needle

export const entityScreens = [
 /* {
    name: 'Entities',
    route: '',
    component: EntitiesScreen,
    options: {
      headerLeft: DrawerButton,
    },
  },
  {
    name: 'DadosPessoais',
    route: 'dados-pessoais',
    component: DadosPessoaisScreen,
    options: {
      title: 'DadosPessoais',
      headerLeft: () => <HeaderBackButton onPress={() => navigate('Entities')} />,
      headerRight: () => (
        <HeaderBackButton
          label=" New "
          onPress={() => navigate('DadosPessoaisEdit', { id: undefined })}
          backImage={props => <Ionicons name="add-circle-outline" size={32} color={props.tintColor} />}
        />
      ),
    },
  },
  {
    name: 'DadosPessoaisDetail',
    route: 'dados-pessoais/detail',
    component: DadosPessoaisDetailScreen,
    options: { title: 'View DadosPessoais', headerLeft: () => <HeaderBackButton onPress={() => navigate('DadosPessoais')} /> },
  },
  {
    name: 'DadosPessoaisEdit',
    route: 'dados-pessoais/edit',
    component: DadosPessoaisEditScreen,
    options: {
      title: 'Edit DadosPessoais',
      headerLeft: () => <HeaderBackButton onPress={() => goBackOrIfParamsOrDefault('DadosPessoaisDetail', 'DadosPessoais')} />,
    },
  },
  {
    name: 'Endereco',
    route: 'endereco',
    component: EnderecoScreen,
    options: {
      title: 'Enderecos',
      headerLeft: () => <HeaderBackButton onPress={() => navigate('Entities')} />,
      headerRight: () => (
        <HeaderBackButton
          label=" New "
          onPress={() => navigate('EnderecoEdit', { id: undefined })}
          backImage={props => <Ionicons name="add-circle-outline" size={32} color={props.tintColor} />}
        />
      ),
    },
  },
  {
    name: 'EnderecoDetail',
    route: 'endereco/detail',
    component: EnderecoDetailScreen,
    options: { title: 'View Endereco', headerLeft: () => <HeaderBackButton onPress={() => navigate('Endereco')} /> },
  },
  {
    name: 'EnderecoEdit',
    route: 'endereco/edit',
    component: EnderecoEditScreen,
    options: {
      title: 'Edit Endereco',
      headerLeft: () => <HeaderBackButton onPress={() => goBackOrIfParamsOrDefault('EnderecoDetail', 'Endereco')} />,
    },
  },
  {
    name: 'Mensagem',
    route: 'mensagem',
    component: MensagemScreen,
    options: {
      title: 'Mensagems',
      headerLeft: () => <HeaderBackButton onPress={() => navigate('Entities')} />,
      headerRight: () => (
        <HeaderBackButton
          label=" New "
          onPress={() => navigate('MensagemEdit', { id: undefined })}
          backImage={props => <Ionicons name="add-circle-outline" size={32} color={props.tintColor} />}
        />
      ),
    },
  },
  {
    name: 'MensagemDetail',
    route: 'mensagem/detail',
    component: MensagemDetailScreen,
    options: { title: 'View Mensagem', headerLeft: () => <HeaderBackButton onPress={() => navigate('Mensagem')} /> },
  },
  {
    name: 'MensagemEdit',
    route: 'mensagem/edit',
    component: MensagemEditScreen,
    options: {
      title: 'Edit Mensagem',
      headerLeft: () => <HeaderBackButton onPress={() => goBackOrIfParamsOrDefault('MensagemDetail', 'Mensagem')} />,
    },
  },
  {
    name: 'Aviso',
    route: 'aviso',
    component: AvisoScreen,
    options: {
      title: 'Avisos',
      headerLeft: () => <HeaderBackButton onPress={() => navigate('Entities')} />,
      headerRight: () => (
        <HeaderBackButton
          label=" New "
          onPress={() => navigate('AvisoEdit', { id: undefined })}
          backImage={props => <Ionicons name="add-circle-outline" size={32} color={props.tintColor} />}
        />
      ),
    },
  },
  {
    name: 'AvisoDetail',
    route: 'aviso/detail',
    component: AvisoDetailScreen,
    options: { title: 'View Aviso', headerLeft: () => <HeaderBackButton onPress={() => navigate('Aviso')} /> },
  },
  {
    name: 'AvisoEdit',
    route: 'aviso/edit',
    component: AvisoEditScreen,
    options: {
      title: 'Edit Aviso',
      headerLeft: () => <HeaderBackButton onPress={() => goBackOrIfParamsOrDefault('AvisoDetail', 'Aviso')} />,
    },
  },
  {
    name: 'Documento',
    route: 'documento',
    component: DocumentoScreen,
    options: {
      title: 'Documentos',
      headerLeft: () => <HeaderBackButton onPress={() => navigate('Entities')} />,
      headerRight: () => (
        <HeaderBackButton
          label=" New "
          onPress={() => navigate('DocumentoEdit', { id: undefined })}
          backImage={props => <Ionicons name="add-circle-outline" size={32} color={props.tintColor} />}
        />
      ),
    },
  },
  {
    name: 'DocumentoDetail',
    route: 'documento/detail',
    component: DocumentoDetailScreen,
    options: { title: 'View Documento', headerLeft: () => <HeaderBackButton onPress={() => navigate('Documento')} /> },
  },
  {
    name: 'DocumentoEdit',
    route: 'documento/edit',
    component: DocumentoEditScreen,
    options: {
      title: 'Edit Documento',
      headerLeft: () => <HeaderBackButton onPress={() => goBackOrIfParamsOrDefault('DocumentoDetail', 'Documento')} />,
    },
  },
  {
    name: 'Foto',
    route: 'foto',
    component: FotoScreen,
    options: {
      title: 'Fotos',
      headerLeft: () => <HeaderBackButton onPress={() => navigate('Entities')} />,
      headerRight: () => (
        <HeaderBackButton
          label=" New "
          onPress={() => navigate('FotoEdit', { id: undefined })}
          backImage={props => <Ionicons name="add-circle-outline" size={32} color={props.tintColor} />}
        />
      ),
    },
  },
  {
    name: 'FotoDetail',
    route: 'foto/detail',
    component: FotoDetailScreen,
    options: { title: 'View Foto', headerLeft: () => <HeaderBackButton onPress={() => navigate('Foto')} /> },
  },
  {
    name: 'FotoEdit',
    route: 'foto/edit',
    component: FotoEditScreen,
    options: { title: 'Edit Foto', headerLeft: () => <HeaderBackButton onPress={() => goBackOrIfParamsOrDefault('FotoDetail', 'Foto')} /> },
  },
  {
    name: 'FotoAvatar',
    route: 'foto-avatar',
    component: FotoAvatarScreen,
    options: {
      title: 'FotoAvatars',
      headerLeft: () => <HeaderBackButton onPress={() => navigate('Entities')} />,
      headerRight: () => (
        <HeaderBackButton
          label=" New "
          onPress={() => navigate('FotoAvatarEdit', { id: undefined })}
          backImage={props => <Ionicons name="add-circle-outline" size={32} color={props.tintColor} />}
        />
      ),
    },
  },
  {
    name: 'FotoAvatarDetail',
    route: 'foto-avatar/detail',
    component: FotoAvatarDetailScreen,
    options: { title: 'View FotoAvatar', headerLeft: () => <HeaderBackButton onPress={() => navigate('FotoAvatar')} /> },
  },
  {
    name: 'FotoAvatarEdit',
    route: 'foto-avatar/edit',
    component: FotoAvatarEditScreen,
    options: {
      title: 'Edit FotoAvatar',
      headerLeft: () => <HeaderBackButton onPress={() => goBackOrIfParamsOrDefault('FotoAvatarDetail', 'FotoAvatar')} />,
    },
  },
  {
    name: 'FotoIcon',
    route: 'foto-icon',
    component: FotoIconScreen,
    options: {
      title: 'FotoIcons',
      headerLeft: () => <HeaderBackButton onPress={() => navigate('Entities')} />,
      headerRight: () => (
        <HeaderBackButton
          label=" New "
          onPress={() => navigate('FotoIconEdit', { id: undefined })}
          backImage={props => <Ionicons name="add-circle-outline" size={32} color={props.tintColor} />}
        />
      ),
    },
  },
  {
    name: 'FotoIconDetail',
    route: 'foto-icon/detail',
    component: FotoIconDetailScreen,
    options: { title: 'View FotoIcon', headerLeft: () => <HeaderBackButton onPress={() => navigate('FotoIcon')} /> },
  },
  {
    name: 'FotoIconEdit',
    route: 'foto-icon/edit',
    component: FotoIconEditScreen,
    options: {
      title: 'Edit FotoIcon',
      headerLeft: () => <HeaderBackButton onPress={() => goBackOrIfParamsOrDefault('FotoIconDetail', 'FotoIcon')} />,
    },
  },
  {
    name: 'FotoDocumento',
    route: 'foto-documento',
    component: FotoDocumentoScreen,
    options: {
      title: 'FotoDocumentos',
      headerLeft: () => <HeaderBackButton onPress={() => navigate('Entities')} />,
      headerRight: () => (
        <HeaderBackButton
          label=" New "
          onPress={() => navigate('FotoDocumentoEdit', { id: undefined })}
          backImage={props => <Ionicons name="add-circle-outline" size={32} color={props.tintColor} />}
        />
      ),
    },
  },
  {
    name: 'FotoDocumentoDetail',
    route: 'foto-documento/detail',
    component: FotoDocumentoDetailScreen,
    options: { title: 'View FotoDocumento', headerLeft: () => <HeaderBackButton onPress={() => navigate('FotoDocumento')} /> },
  },
  {
    name: 'FotoDocumentoEdit',
    route: 'foto-documento/edit',
    component: FotoDocumentoEditScreen,
    options: {
      title: 'Edit FotoDocumento',
      headerLeft: () => <HeaderBackButton onPress={() => goBackOrIfParamsOrDefault('FotoDocumentoDetail', 'FotoDocumento')} />,
    },
  },
  {
    name: 'TipoPessoa',
    route: 'tipo-pessoa',
    component: TipoPessoaScreen,
    options: {
      title: 'TipoPessoas',
      headerLeft: () => <HeaderBackButton onPress={() => navigate('Entities')} />,
      headerRight: () => (
        <HeaderBackButton
          label=" New "
          onPress={() => navigate('TipoPessoaEdit', { id: undefined })}
          backImage={props => <Ionicons name="add-circle-outline" size={32} color={props.tintColor} />}
        />
      ),
    },
  },
  {
    name: 'TipoPessoaDetail',
    route: 'tipo-pessoa/detail',
    component: TipoPessoaDetailScreen,
    options: { title: 'View TipoPessoa', headerLeft: () => <HeaderBackButton onPress={() => navigate('TipoPessoa')} /> },
  },
  {
    name: 'TipoPessoaEdit',
    route: 'tipo-pessoa/edit',
    component: TipoPessoaEditScreen,
    options: {
      title: 'Edit TipoPessoa',
      headerLeft: () => <HeaderBackButton onPress={() => goBackOrIfParamsOrDefault('TipoPessoaDetail', 'TipoPessoa')} />,
    },
  },
  {
    name: 'TipoDocumento',
    route: 'tipo-documento',
    component: TipoDocumentoScreen,
    options: {
      title: 'TipoDocumentos',
      headerLeft: () => <HeaderBackButton onPress={() => navigate('Entities')} />,
      headerRight: () => (
        <HeaderBackButton
          label=" New "
          onPress={() => navigate('TipoDocumentoEdit', { id: undefined })}
          backImage={props => <Ionicons name="add-circle-outline" size={32} color={props.tintColor} />}
        />
      ),
    },
  },
  {
    name: 'TipoDocumentoDetail',
    route: 'tipo-documento/detail',
    component: TipoDocumentoDetailScreen,
    options: { title: 'View TipoDocumento', headerLeft: () => <HeaderBackButton onPress={() => navigate('TipoDocumento')} /> },
  },
  {
    name: 'TipoDocumentoEdit',
    route: 'tipo-documento/edit',
    component: TipoDocumentoEditScreen,
    options: {
      title: 'Edit TipoDocumento',
      headerLeft: () => <HeaderBackButton onPress={() => goBackOrIfParamsOrDefault('TipoDocumentoDetail', 'TipoDocumento')} />,
    },
  },
  {
    name: 'TipoMensagem',
    route: 'tipo-mensagem',
    component: TipoMensagemScreen,
    options: {
      title: 'TipoMensagems',
      headerLeft: () => <HeaderBackButton onPress={() => navigate('Entities')} />,
      headerRight: () => (
        <HeaderBackButton
          label=" New "
          onPress={() => navigate('TipoMensagemEdit', { id: undefined })}
          backImage={props => <Ionicons name="add-circle-outline" size={32} color={props.tintColor} />}
        />
      ),
    },
  },
  {
    name: 'TipoMensagemDetail',
    route: 'tipo-mensagem/detail',
    component: TipoMensagemDetailScreen,
    options: { title: 'View TipoMensagem', headerLeft: () => <HeaderBackButton onPress={() => navigate('TipoMensagem')} /> },
  },
  {
    name: 'TipoMensagemEdit',
    route: 'tipo-mensagem/edit',
    component: TipoMensagemEditScreen,
    options: {
      title: 'Edit TipoMensagem',
      headerLeft: () => <HeaderBackButton onPress={() => goBackOrIfParamsOrDefault('TipoMensagemDetail', 'TipoMensagem')} />,
    },
  },
  {
    name: 'Raca',
    route: 'raca',
    component: RacaScreen,
    options: {
      title: 'Racas',
      headerLeft: () => <HeaderBackButton onPress={() => navigate('Entities')} />,
      headerRight: () => (
        <HeaderBackButton
          label=" New "
          onPress={() => navigate('RacaEdit', { id: undefined })}
          backImage={props => <Ionicons name="add-circle-outline" size={32} color={props.tintColor} />}
        />
      ),
    },
  },
  {
    name: 'RacaDetail',
    route: 'raca/detail',
    component: RacaDetailScreen,
    options: { title: 'View Raca', headerLeft: () => <HeaderBackButton onPress={() => navigate('Raca')} /> },
  },
  {
    name: 'RacaEdit',
    route: 'raca/edit',
    component: RacaEditScreen,
    options: { title: 'Edit Raca', headerLeft: () => <HeaderBackButton onPress={() => goBackOrIfParamsOrDefault('RacaDetail', 'Raca')} /> },
  },
  {
    name: 'Religiao',
    route: 'religiao',
    component: ReligiaoScreen,
    options: {
      title: 'Religiaos',
      headerLeft: () => <HeaderBackButton onPress={() => navigate('Entities')} />,
      headerRight: () => (
        <HeaderBackButton
          label=" New "
          onPress={() => navigate('ReligiaoEdit', { id: undefined })}
          backImage={props => <Ionicons name="add-circle-outline" size={32} color={props.tintColor} />}
        />
      ),
    },
  },
  {
    name: 'ReligiaoDetail',
    route: 'religiao/detail',
    component: ReligiaoDetailScreen,
    options: { title: 'View Religiao', headerLeft: () => <HeaderBackButton onPress={() => navigate('Religiao')} /> },
  },
  {
    name: 'ReligiaoEdit',
    route: 'religiao/edit',
    component: ReligiaoEditScreen,
    options: {
      title: 'Edit Religiao',
      headerLeft: () => <HeaderBackButton onPress={() => goBackOrIfParamsOrDefault('ReligiaoDetail', 'Religiao')} />,
    },
  },
  {
    name: 'EstadoCivil',
    route: 'estado-civil',
    component: EstadoCivilScreen,
    options: {
      title: 'EstadoCivils',
      headerLeft: () => <HeaderBackButton onPress={() => navigate('Entities')} />,
      headerRight: () => (
        <HeaderBackButton
          label=" New "
          onPress={() => navigate('EstadoCivilEdit', { id: undefined })}
          backImage={props => <Ionicons name="add-circle-outline" size={32} color={props.tintColor} />}
        />
      ),
    },
  },
  {
    name: 'EstadoCivilDetail',
    route: 'estado-civil/detail',
    component: EstadoCivilDetailScreen,
    options: { title: 'View EstadoCivil', headerLeft: () => <HeaderBackButton onPress={() => navigate('EstadoCivil')} /> },
  },
  {
    name: 'EstadoCivilEdit',
    route: 'estado-civil/edit',
    component: EstadoCivilEditScreen,
    options: {
      title: 'Edit EstadoCivil',
      headerLeft: () => <HeaderBackButton onPress={() => goBackOrIfParamsOrDefault('EstadoCivilDetail', 'EstadoCivil')} />,
    },
  },*/
  // jhipster-react-native-navigation-declaration-needle
];

export const getEntityRoutes = () => {
  const routes = {};
  entityScreens.forEach(screen => {
    routes[screen.name] = screen.route;
  });
  return routes;
};

const EntityStack = createStackNavigator();

export default function EntityStackScreen() {
  return (
    <EntityStack.Navigator>
      {entityScreens.map((screen, index) => {
        return <EntityStack.Screen name={screen.name} component={screen.component} key={index} options={screen.options} />;
      })}
    </EntityStack.Navigator>
  );
}
