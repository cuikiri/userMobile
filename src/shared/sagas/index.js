import { all, takeLatest } from 'redux-saga/effects';
import AppConfig from '../../config/app-config';
import API from '../services/api';
import FixtureAPI from '../services/fixture-api';

/* ------------- Types ------------- */

import { ForgotPasswordTypes } from '@/modules/account/password-reset/forgot-password.reducer';
import { ChangePasswordTypes } from '@/modules/account/password/change-password.reducer';
import { RegisterTypes } from '@/modules/account/register/register.reducer';
import { EstadoCivilTypes } from '@/modules/entities/config/estado-civil/estado-civil.reducer';
import { RacaTypes } from '@/modules/entities/config/raca/raca.reducer';
import { ReligiaoTypes } from '@/modules/entities/config/religiao/religiao.reducer';
import { TipoDocumentoActions } from '@/modules/entities/config/tipo-documento/tipo-documento.reducer';
//import { TipoMensagemTypes } from '../../modules/entities/config/tipo-mensagem/tipo-mensagem.reducer';
import { TipoPessoaTypes } from '@/modules/entities/config/tipo-pessoa/tipo-pessoa.reducer';
//import { FotoAvatarTypes } from '../../modules/entities/foto/foto-avatar/foto-avatar.reducer';
import { FotoDocumentoTypes } from '@/modules/entities/foto/foto-documento/foto-documento.reducer';
//import { FotoIconTypes } from '../../modules/entities/foto/foto-icon/foto-icon.reducer';
//import { FotoTypes } from '../../modules/entities/foto/foto/foto.reducer';
//import { AvisoTypes } from '../../modules/entities/user/aviso/aviso.reducer';
import { DocumentoTypes } from '@/modules/entities/user/documento/documento.reducer';
import { EnderecoTypes } from '@/modules/entities/user/endereco/endereco.reducer';
import { DadosPessoaisTypes } from '../../modules/entities/user/dados-pessoais/dados-pessoais.reducer';
//import { MensagemTypes } from '../../modules/entities/user/mensagem/mensagem.reducer';
import { LoginTypes } from '@/modules/login/login.reducer';
import { AccountTypes } from '@/shared/reducers/account.reducer';
//import { UserTypes } from '../../shared/reducers/user.reducer';
import { StartupTypes } from '@/shared/reducers/startup.reducer';
// jhipster-react-native-saga-redux-import-needle

/* ------------- Sagas ------------- */

import { forgotPassword } from '@/modules/account/password-reset/forgot-password.sagas';
import { changePassword } from '@/modules/account/password/change-password.sagas';
import { register } from '@/modules/account/register/register.sagas';
import EstadoCivilSagas from '@/modules/entities/config/estado-civil/estado-civil.sagas';
import RacaSagas from '@/modules/entities/config/raca/raca.sagas';
import ReligiaoSagas from '@/modules/entities/config/religiao/religiao.sagas';
import TipoDocumentoSagas from '@/modules/entities/config/tipo-documento/tipo-documento.sagas';
//import TipoMensagemSagas from '../../modules/entities/config/tipo-mensagem/tipo-mensagem.sagas';
import TipoPessoaSagas from '@/modules/entities/config/tipo-pessoa/tipo-pessoa.sagas';
//import FotoAvatarSagas from '../../modules/entities/foto/foto-avatar/foto-avatar.sagas';
import FotoDocumentoSagas from '@/modules/entities/foto/foto-documento/foto-documento.sagas';
//import FotoIconSagas from '../../modules/entities/foto/foto-icon/foto-icon.sagas';
//import FotoSagas from '../../modules/entities/foto/foto/foto.sagas';
//import AvisoSagas from '../../modules/entities/user/aviso/aviso.sagas';
import DadosPessoaisSagas from '@/modules/entities/user/dados-pessoais/dados-pessoais.sagas';
import DocumentoSagas from '@/modules/entities/user/documento/documento.sagas';
import EnderecoSagas from '@/modules/entities/user/endereco/endereco.sagas';
//import MensagemSagas from '../../modules/entities/user/mensagem/mensagem.sagas';
import { login, loginLoad, logout } from '../../modules/login/login.sagas';
import { getAccount, updateAccount } from '../../shared/sagas/account.sagas';
//import UserSagas from '../../shared/sagas/user.sagas';
import { startup } from './startup.saga';
// jhipster-react-native-saga-method-import-needle

/* ------------- API ------------- */

// The API we use is only used from Sagas, so we create it here and pass along
// to the sagas which need it.
const api = AppConfig.useFixtures ? FixtureAPI : API.create();

/* ------------- Connect Types To Sagas ------------- */

export default function* root() {
  yield all([
    // some sagas only receive an action
    takeLatest(StartupTypes.STARTUP, startup),

    // JHipster accounts
    takeLatest(LoginTypes.LOGIN_LOAD, loginLoad, api),
    takeLatest(LoginTypes.LOGIN_REQUEST, login, api),
    takeLatest(LoginTypes.LOGOUT_REQUEST, logout, api),

    takeLatest(DadosPessoaisTypes.DADOS_PESSOAIS_REQUEST, DadosPessoaisSagas.getDadosPessoais, api),
    takeLatest(DadosPessoaisTypes.DADOS_PESSOAIS_BY_USER_REQUEST, DadosPessoaisSagas.getDadosPessoaisByUser, api),
    takeLatest(DadosPessoaisTypes.DADOS_PESSOAIS_ALL_REQUEST, DadosPessoaisSagas.getAllDadosPessoais, api),
    takeLatest(DadosPessoaisTypes.DAOOS_PESSOAIS_UPDATE_REQUEST, DadosPessoaisSagas.updateDadosPessoais, api),
    takeLatest(DadosPessoaisTypes.DADOS_PESSOAIS_DELETE_REQUEST, DadosPessoaisSagas.deleteDadosPessoais, api),

    takeLatest(EnderecoTypes.ENDERECO_REQUEST, EnderecoSagas.getEndereco, api),
    takeLatest(EnderecoTypes.ENDERECO_ALL_REQUEST, EnderecoSagas.getAllEnderecos, api),
    takeLatest(EnderecoTypes.ENDERECO_ALL_BY_PERSONAL_ID_REQUEST, EnderecoSagas.getAllEnderecosByDadoPessoalId, api),
    takeLatest(EnderecoTypes.ENDERECO_UPDATE_REQUEST, EnderecoSagas.updateEndereco, api),
    takeLatest(EnderecoTypes.ENDERECO_DELETE_REQUEST, EnderecoSagas.deleteEndereco, api),

    //takeLatest(MensagemTypes.MENSAGEM_REQUEST, MensagemSagas.getMensagem, api),
    //takeLatest(MensagemTypes.MENSAGEM_ALL_REQUEST, MensagemSagas.getAllMensagems, api),
    //takeLatest(MensagemTypes.MENSAGEM_UPDATE_REQUEST, MensagemSagas.updateMensagem, api),
    //takeLatest(MensagemTypes.MENSAGEM_DELETE_REQUEST, MensagemSagas.deleteMensagem, api),
//
    //takeLatest(AvisoTypes.AVISO_REQUEST, AvisoSagas.getAviso, api),
    //takeLatest(AvisoTypes.AVISO_ALL_REQUEST, AvisoSagas.getAllAvisos, api),
    //takeLatest(AvisoTypes.AVISO_UPDATE_REQUEST, AvisoSagas.updateAviso, api),
    //takeLatest(AvisoTypes.AVISO_DELETE_REQUEST, AvisoSagas.deleteAviso, api),

    takeLatest(DocumentoTypes.DOCUMENTO_REQUEST, DocumentoSagas.getDocumento, api),
    takeLatest(DocumentoTypes.DOCUMENTO_ALL_REQUEST, DocumentoSagas.getAllDocumentos, api),
    takeLatest(DocumentoTypes.DOCUMENTO_ALL_BY_PERSONAL_ID_REQUEST, DocumentoSagas.getAllDocumentosByDadoPessoalId, api),
    takeLatest(DocumentoTypes.DOCUMENTO_UPDATE_REQUEST, DocumentoSagas.updateDocumento, api),
    takeLatest(DocumentoTypes.DOCUMENTO_DELETE_REQUEST, DocumentoSagas.deleteDocumento, api),

    //takeLatest(FotoTypes.FOTO_REQUEST, FotoSagas.getFoto, api),
    //takeLatest(FotoTypes.FOTO_ALL_REQUEST, FotoSagas.getAllFotos, api),
    //takeLatest(FotoTypes.FOTO_UPDATE_REQUEST, FotoSagas.updateFoto, api),
    //takeLatest(FotoTypes.FOTO_DELETE_REQUEST, FotoSagas.deleteFoto, api),
//
    //takeLatest(FotoAvatarTypes.FOTO_AVATAR_REQUEST, FotoAvatarSagas.getFotoAvatar, api),
    //takeLatest(FotoAvatarTypes.FOTO_AVATAR_ALL_REQUEST, FotoAvatarSagas.getAllFotoAvatars, api),
    //takeLatest(FotoAvatarTypes.FOTO_AVATAR_UPDATE_REQUEST, FotoAvatarSagas.updateFotoAvatar, api),
    //takeLatest(FotoAvatarTypes.FOTO_AVATAR_DELETE_REQUEST, FotoAvatarSagas.deleteFotoAvatar, api),
//
    //takeLatest(FotoIconTypes.FOTO_ICON_REQUEST, FotoIconSagas.getFotoIcon, api),
    //takeLatest(FotoIconTypes.FOTO_ICON_ALL_REQUEST, FotoIconSagas.getAllFotoIcons, api),
    //takeLatest(FotoIconTypes.FOTO_ICON_UPDATE_REQUEST, FotoIconSagas.updateFotoIcon, api),
    //takeLatest(FotoIconTypes.FOTO_ICON_DELETE_REQUEST, FotoIconSagas.deleteFotoIcon, api),

    takeLatest(FotoDocumentoTypes.FOTO_DOCUMENTO_REQUEST, FotoDocumentoSagas.getFotoDocumento, api),
    takeLatest(FotoDocumentoTypes.FOTO_DOCUMENTO_ALL_REQUEST, FotoDocumentoSagas.getAllFotoDocumentos, api),
    takeLatest(FotoDocumentoTypes.FOTO_DOCUMENTO_ALL_BY_DOCUMENTO_ID_REQUEST, FotoDocumentoSagas.getAllFotoDocumentosByDocumentoId, api),
    takeLatest(FotoDocumentoTypes.FOTO_DOCUMENTO_UPDATE_REQUEST, FotoDocumentoSagas.updateFotoDocumento, api),
    takeLatest(FotoDocumentoTypes.FOTO_DOCUMENTO_DELETE_REQUEST, FotoDocumentoSagas.deleteFotoDocumento, api),

    takeLatest(TipoPessoaTypes.TIPO_PESSOA_REQUEST, TipoPessoaSagas.getTipoPessoa, api),
    takeLatest(TipoPessoaTypes.TIPO_PESSOA_ALL_REQUEST, TipoPessoaSagas.getAllTipoPessoas, api),
    takeLatest(TipoPessoaTypes.TIPO_PESSOA_UPDATE_REQUEST, TipoPessoaSagas.updateTipoPessoa, api),
    takeLatest(TipoPessoaTypes.TIPO_PESSOA_DELETE_REQUEST, TipoPessoaSagas.deleteTipoPessoa, api),

    takeLatest(TipoDocumentoActions.tipoDocumentoRequest, TipoDocumentoSagas.getTipoDocumento, api),
    takeLatest(TipoDocumentoActions.tipoDocumentoAllRequest, TipoDocumentoSagas.getAllTipoDocumentos, api),
    takeLatest(TipoDocumentoActions.tipoDocumentoUpdateRequest, TipoDocumentoSagas.updateTipoDocumento, api),
    takeLatest(TipoDocumentoActions.tipoDocumentoDeleteRequest, TipoDocumentoSagas.deleteTipoDocumento, api),

    //takeLatest(TipoMensagemTypes.TIPO_MENSAGEM_REQUEST, TipoMensagemSagas.getTipoMensagem, api),
    //takeLatest(TipoMensagemTypes.TIPO_MENSAGEM_ALL_REQUEST, TipoMensagemSagas.getAllTipoMensagems, api),
    //takeLatest(TipoMensagemTypes.TIPO_MENSAGEM_UPDATE_REQUEST, TipoMensagemSagas.updateTipoMensagem, api),
    //takeLatest(TipoMensagemTypes.TIPO_MENSAGEM_DELETE_REQUEST, TipoMensagemSagas.deleteTipoMensagem, api),

    takeLatest(RacaTypes.RACA_REQUEST, RacaSagas.getRaca, api),
    takeLatest(RacaTypes.RACA_ALL_REQUEST, RacaSagas.getAllRacas, api),
    takeLatest(RacaTypes.RACA_UPDATE_REQUEST, RacaSagas.updateRaca, api),
    takeLatest(RacaTypes.RACA_DELETE_REQUEST, RacaSagas.deleteRaca, api),

    takeLatest(ReligiaoTypes.RELIGIAO_REQUEST, ReligiaoSagas.getReligiao, api),
    takeLatest(ReligiaoTypes.RELIGIAO_ALL_REQUEST, ReligiaoSagas.getAllReligiaos, api),
    takeLatest(ReligiaoTypes.RELIGIAO_UPDATE_REQUEST, ReligiaoSagas.updateReligiao, api),
    takeLatest(ReligiaoTypes.RELIGIAO_DELETE_REQUEST, ReligiaoSagas.deleteReligiao, api),

    takeLatest(EstadoCivilTypes.ESTADO_CIVIL_REQUEST, EstadoCivilSagas.getEstadoCivil, api),
    takeLatest(EstadoCivilTypes.ESTADO_CIVIL_ALL_REQUEST, EstadoCivilSagas.getAllEstadoCivils, api),
    takeLatest(EstadoCivilTypes.ESTADO_CIVIL_UPDATE_REQUEST, EstadoCivilSagas.updateEstadoCivil, api),
    takeLatest(EstadoCivilTypes.ESTADO_CIVIL_DELETE_REQUEST, EstadoCivilSagas.deleteEstadoCivil, api),
    //// jhipster-react-native-saga-redux-connect-needle

    takeLatest(RegisterTypes.REGISTER_REQUEST, register, api),
    takeLatest(ForgotPasswordTypes.FORGOT_PASSWORD_REQUEST, forgotPassword, api),
    takeLatest(ChangePasswordTypes.CHANGE_PASSWORD_REQUEST, changePassword, api),
    //takeLatest(UserTypes.USER_REQUEST, UserSagas.getUser, api),
    //takeLatest(UserTypes.USER_UPDATE_REQUEST, UserSagas.updateUser, api),
    //takeLatest(UserTypes.USER_DELETE_REQUEST, UserSagas.deleteUser, api),
    //takeLatest(UserTypes.USER_ALL_REQUEST, UserSagas.getAllUsers, api),
//
    takeLatest(AccountTypes.ACCOUNT_REQUEST, getAccount, api),
    takeLatest(AccountTypes.ACCOUNT_UPDATE_REQUEST, updateAccount, api),
  ]);
}
