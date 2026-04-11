// a library to wrap and simplify api calls
import apisauce from 'apisauce';

import AppConfig from '@/config/app-config';

// our "constructor"
const create = (baseURL = AppConfig.apiUrl) => {
  // ------
  // STEP 1
  // ------
  //
  // Create and configure an apisauce-based api object.
  //
  const api = apisauce.create({
    // base URL is read from the "constructor"
    baseURL,
    // here are some default headers
    headers: {
      'Cache-Control': 'no-cache',
    },
    // 10 second timeout...
    timeout: 10000,
  });

  // ------
  // STEP 2
  // ------
  //
  // Define some functions that call the api.  The goal is to provide
  // a thin wrapper of the api layer providing nicer feeling functions
  // rather than "get", "post" and friends.
  //
  // I generally don't like wrapping the output at this level because
  // sometimes specific actions need to be take on `403` or `401`, etc.
  //
  // Since we can't hide from that, we embrace it by getting out of the
  // way at this level.
  //
  const setAuthToken = userAuth => api.setHeader('Authorization', `Bearer ${userAuth}`);
  const removeAuthToken = () => api.deleteHeader('Authorization');
  const login = userAuth => api.post('api/authenticate', userAuth);
  const register = user => api.post('api/register', user);
  const forgotPassword = data =>
    api.post('api/account/reset-password/init', data, {
      headers: { 'Content-Type': 'text/plain', Accept: 'application/json, text/plain, */*' },
    });

  const getAccount = () => api.get('api/account');
  const updateAccount = account => api.post('api/account', account);
  const changePassword = (currentPassword, newPassword) =>
    api.post(
      'api/account/change-password',
      { currentPassword, newPassword },
      { headers: { 'Content-Type': 'application/json', Accept: 'application/json, text/plain, */*' } },
    );

  const getUser = userId => api.get(`api/users/${userId}`);
  const getAllUsers = options => api.get('api/users', options);
  const createUser = user => api.post('api/users', user);
  const updateUser = user => api.put('api/users', user);
  const deleteUser = userId => api.delete(`api/users/${userId}`);

  const getDadosPessoais = dadosPessoaisId => api.get(`api/dados-pessoais/${dadosPessoaisId}`);
  const getDadosPessoaisByUser = () => api.get(`api/dados-pessoais/user`);
  const getAllDadosPessoais = options => api.get('api/dados-pessoais', options);
  const createDadosPessoais = dadosPessoais => api.post('api/dados-pessoais', dadosPessoais);
  const updateDadosPessoais = dadosPessoais => api.put(`api/dados-pessoais/${dadosPessoais.id}`, dadosPessoais);
  const deleteDadosPessoais = dadosPessoaisId => api.delete(`api/dados-pessoais/${dadosPessoaisId}`);

  const getEndereco = enderecoId => api.get(`api/enderecos/${enderecoId}`);
  const getAllEnderecos = options => api.get('api/enderecos', options);
  const getAllEnderecosByDadoPessoalId = (personalId , options) => api.get(`api/enderecos/dadospessoais/${personalId}`, options);
  const createEndereco = endereco => api.post('api/enderecos', endereco);
  const updateEndereco = endereco => api.put(`api/enderecos/${endereco.id}`, endereco);
  const deleteEndereco = enderecoId => api.delete(`api/enderecos/${enderecoId}`);

  const getMensagem = mensagemId => api.get(`api/mensagems/${mensagemId}`);
  const getAllMensagems = options => api.get('api/mensagems', options);
  const createMensagem = mensagem => api.post('api/mensagems', mensagem);
  const updateMensagem = mensagem => api.put(`api/mensagems/${mensagem.id}`, mensagem);
  const deleteMensagem = mensagemId => api.delete(`api/mensagems/${mensagemId}`);

  const getAviso = avisoId => api.get(`api/avisos/${avisoId}`);
  const getAllAvisos = options => api.get('api/avisos', options);
  const createAviso = aviso => api.post('api/avisos', aviso);
  const updateAviso = aviso => api.put(`api/avisos/${aviso.id}`, aviso);
  const deleteAviso = avisoId => api.delete(`api/avisos/${avisoId}`);

  const getDocumento = documentoId => api.get(`api/documentos/${documentoId}`);
  const getAllDocumentos = options => api.get('api/documentos', options);
  const getAllDocumentosByDadoPessoalId = (personalId , options) => api.get(`api/documentos/dadospessoais/${personalId}`, options);
  const createDocumento = documento => api.post('api/documentos', documento);
  const updateDocumento = documento => api.put(`api/documentos/${documento.id}`, documento);
  const deleteDocumento = documentoId => api.delete(`api/documentos/${documentoId}`);

  const getFoto = fotoId => api.get(`api/fotos/${fotoId}`);
  const getAllFotos = options => api.get('api/fotos', options);
  const createFoto = foto => api.post('api/fotos', foto);
  const updateFoto = foto => api.put(`api/fotos/${foto.id}`, foto);
  const deleteFoto = fotoId => api.delete(`api/fotos/${fotoId}`);

  const getFotoAvatar = fotoAvatarId => api.get(`api/foto-avatars/${fotoAvatarId}`);
  const getAllFotoAvatars = options => api.get('api/foto-avatars', options);
  const createFotoAvatar = fotoAvatar => api.post('api/foto-avatars', fotoAvatar);
  const updateFotoAvatar = fotoAvatar => api.put(`api/foto-avatars/${fotoAvatar.id}`, fotoAvatar);
  const deleteFotoAvatar = fotoAvatarId => api.delete(`api/foto-avatars/${fotoAvatarId}`);

  const getFotoIcon = fotoIconId => api.get(`api/foto-icons/${fotoIconId}`);
  const getAllFotoIcons = options => api.get('api/foto-icons', options);
  const createFotoIcon = fotoIcon => api.post('api/foto-icons', fotoIcon);
  const updateFotoIcon = fotoIcon => api.put(`api/foto-icons/${fotoIcon.id}`, fotoIcon);
  const deleteFotoIcon = fotoIconId => api.delete(`api/foto-icons/${fotoIconId}`);

  const getFotoDocumento = fotoDocumentoId => api.get(`api/foto-documentos/${fotoDocumentoId}`);
  const getAllFotoDocumentos = options => api.get('api/foto-documentos', options);
  const getAllFotoDocumentosByDocumentoId = (documentoId, options) => api.get(`api/foto-documentos/documento/${documentoId}`, options);
  
  const createFotoDocumento = fotoDocumento => api.post('api/foto-documentos', fotoDocumento);
  const updateFotoDocumento = fotoDocumento => api.put(`api/foto-documentos/${fotoDocumento.id}`, fotoDocumento);
  const deleteFotoDocumento = fotoDocumentoId => api.delete(`api/foto-documentos/${fotoDocumentoId}`);

  const getTipoPessoa = tipoPessoaId => api.get(`api/tipo-pessoas/${tipoPessoaId}`);
  const getAllTipoPessoas = options => api.get('api/tipo-pessoas', options);
  const createTipoPessoa = tipoPessoa => api.post('api/tipo-pessoas', tipoPessoa);
  const updateTipoPessoa = tipoPessoa => api.put(`api/tipo-pessoas/${tipoPessoa.id}`, tipoPessoa);
  const deleteTipoPessoa = tipoPessoaId => api.delete(`api/tipo-pessoas/${tipoPessoaId}`);

  const getTipoDocumento = tipoDocumentoId => api.get(`api/tipo-documentos/${tipoDocumentoId}`);
  const getAllTipoDocumentos = options => api.get('api/tipo-documentos', options);
  const createTipoDocumento = tipoDocumento => api.post('api/tipo-documentos', tipoDocumento);
  const updateTipoDocumento = tipoDocumento => api.put(`api/tipo-documentos/${tipoDocumento.id}`, tipoDocumento);
  const deleteTipoDocumento = tipoDocumentoId => api.delete(`api/tipo-documentos/${tipoDocumentoId}`);

  const getTipoMensagem = tipoMensagemId => api.get(`api/tipo-mensagems/${tipoMensagemId}`);
  const getAllTipoMensagems = options => api.get('api/tipo-mensagems', options);
  const createTipoMensagem = tipoMensagem => api.post('api/tipo-mensagems', tipoMensagem);
  const updateTipoMensagem = tipoMensagem => api.put(`api/tipo-mensagems/${tipoMensagem.id}`, tipoMensagem);
  const deleteTipoMensagem = tipoMensagemId => api.delete(`api/tipo-mensagems/${tipoMensagemId}`);

  const getRaca = racaId => api.get(`api/racas/${racaId}`);
  const getAllRacas = options => api.get('api/racas', options);
  const createRaca = raca => api.post('api/racas', raca);
  const updateRaca = raca => api.put(`api/racas/${raca.id}`, raca);
  const deleteRaca = racaId => api.delete(`api/racas/${racaId}`);

  const getReligiao = religiaoId => api.get(`api/religiaos/${religiaoId}`);
  const getAllReligiaos = options => api.get('api/religiaos', options);
  const createReligiao = religiao => api.post('api/religiaos', religiao);
  const updateReligiao = religiao => api.put(`api/religiaos/${religiao.id}`, religiao);
  const deleteReligiao = religiaoId => api.delete(`api/religiaos/${religiaoId}`);

  const getEstadoCivil = estadoCivilId => api.get(`api/estado-civils/${estadoCivilId}`);
  const getAllEstadoCivils = options => api.get('api/estado-civils', options);
  const createEstadoCivil = estadoCivil => api.post('api/estado-civils', estadoCivil);
  const updateEstadoCivil = estadoCivil => api.put(`api/estado-civils/${estadoCivil.id}`, estadoCivil);
  const deleteEstadoCivil = estadoCivilId => api.delete(`api/estado-civils/${estadoCivilId}`);
  // jhipster-react-native-api-method-needle

  // ------
  // STEP 3
  // ------
  //
  // Return back a collection of functions that we would consider our
  // interface.  Most of the time it'll be just the list of all the
  // methods in step 2.
  //
  // Notice we're not returning back the `api` created in step 1?  That's
  // because it is scoped privately.  This is one way to create truly
  // private scoped goodies in JavaScript.
  //
  return {
    // a list of the API functions from step 2
    createUser,
    updateUser,
    getAllUsers,
    getUser,
    deleteUser,

    createDadosPessoais,
    updateDadosPessoais,
    getAllDadosPessoais,
    getDadosPessoais,
    getDadosPessoaisByUser,
    deleteDadosPessoais,

    createEndereco,
    updateEndereco,
    getAllEnderecos,
    getAllEnderecosByDadoPessoalId,
    getEndereco,
    deleteEndereco,

    createMensagem,
    updateMensagem,
    getAllMensagems,
    getMensagem,
    deleteMensagem,

    createAviso,
    updateAviso,
    getAllAvisos,
    getAviso,
    deleteAviso,

    createDocumento,
    updateDocumento,
    getAllDocumentos,
    getAllDocumentosByDadoPessoalId,
    getDocumento,
    deleteDocumento,

    createFoto,
    updateFoto,
    getAllFotos,
    getFoto,
    deleteFoto,

    createFotoAvatar,
    updateFotoAvatar,
    getAllFotoAvatars,
    getFotoAvatar,
    deleteFotoAvatar,

    createFotoIcon,
    updateFotoIcon,
    getAllFotoIcons,
    getFotoIcon,
    deleteFotoIcon,

    createFotoDocumento,
    updateFotoDocumento,
    getAllFotoDocumentos,
    getAllFotoDocumentosByDocumentoId,
    getFotoDocumento,
    deleteFotoDocumento,

    createTipoPessoa,
    updateTipoPessoa,
    getAllTipoPessoas,
    getTipoPessoa,
    deleteTipoPessoa,

    createTipoDocumento,
    updateTipoDocumento,
    getAllTipoDocumentos,
    getTipoDocumento,
    deleteTipoDocumento,

    createTipoMensagem,
    updateTipoMensagem,
    getAllTipoMensagems,
    getTipoMensagem,
    deleteTipoMensagem,

    createRaca,
    updateRaca,
    getAllRacas,
    getRaca,
    deleteRaca,

    createReligiao,
    updateReligiao,
    getAllReligiaos,
    getReligiao,
    deleteReligiao,

    createEstadoCivil,
    updateEstadoCivil,
    getAllEstadoCivils,
    getEstadoCivil,
    deleteEstadoCivil,
    // jhipster-react-native-api-export-needle
    setAuthToken,
    removeAuthToken,
    login,
    register,
    forgotPassword,
    getAccount,
    updateAccount,
    changePassword,
  };
};

// let's return back our create method as the default.
export default {
  create,
};
