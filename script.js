// ═══════════════════════════════════════
// FIREBASE INIT
// ═══════════════════════════════════════
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.6.0/firebase-app.js";
import { 
  getAuth, 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword, 
  signOut,
  sendPasswordResetEmail,
  reauthenticateWithCredential,
  EmailAuthProvider,
  updatePassword
} from "https://www.gstatic.com/firebasejs/11.6.0/firebase-auth.js";
import { 
  getFirestore, 
  doc, 
  setDoc, 
  getDoc, 
  updateDoc 
} from "https://www.gstatic.com/firebasejs/11.6.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyAXM4wo_lmrSYx3TzmdcpOOTrClxVhWHW4",
  authDomain: "zuno-pwa.firebaseapp.com",
  projectId: "zuno-pwa",
  storageBucket: "zuno-pwa.firebasestorage.app",
  messagingSenderId: "452598191701",
  appId: "1:452598191701:web:20344b0ceb722839c5e6dc"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

// ═══════════════════════════════════════
// TRANSLATIONS / i18n
// ═══════════════════════════════════════
const translations = {
  pt: {
    loginSub: 'Faça seu login para continuar', signupSub: 'Crie sua conta para continuar',
    tabLogin: 'Entrar', tabSignup: 'Cadastrar', labelName: 'Nome', labelEmail: 'Email', labelPass: 'Senha',
    btnEnter: 'Entrar', btnSignup: 'Cadastrar', forgotPass: 'Esqueceu a senha?',
    noAccount: 'Não tem uma conta? ', hasAccount: 'Já tem uma conta? ',
    registerLink: 'Cadastre-se', loginLink: 'Fazer login', orWith: 'Ou continue com',
    greeting: 'Para onde você vai hoje?', searchPlaceholder: 'Pesquisar destino...',
    savedPlaces: 'Lugares salvos', addPlace: '+ Adicionar', navHome: 'Início', navAccount: 'Conta',
    searchTitle: 'Para onde?', originPlaceholder: 'Sua localização atual', destPlaceholder: 'Para onde?',
    searchBtn: 'Buscar viagem', popularDests: 'Destinos populares',
    recentHistory: 'Histórico', noResults: 'Nenhum resultado encontrado',
    noResultsSub: 'Pressione "Buscar viagem" para continuar',
    chooseTransport: 'Escolha seu transporte', tripOriginLabel: 'Origem', tripDestLabel: 'Destino',
    confirmTrip: 'Confirmar viagem', lookingDriver: 'Aguarde enquanto encontramos um motorista próximo a você...',
    tripConfirmed: '✅ Viagem confirmada!', driverWay: 'Viagem confirmada! Motorista a caminho.',
    editProfile: 'Editar perfil', accountMenu: 'Conta', accountDesc: 'Dados pessoais e preferências',
    paymentsMenu: 'Pagamentos', paymentsDesc: 'Métodos de pagamento',
    securityMenu: 'Segurança', securityDesc: 'Senha e autenticação',
    tripsMenu: 'Viagens', tripsDesc: 'Histórico de viagens',
    notifsMenu: 'Notificações', notifsDesc: 'Preferências de notificação',
    settingsMenu: 'Configurações', settingsDesc: 'Configurações do aplicativo',
    logout: 'Sair', logoutSub: 'Fazer logout da conta',
    statTrips: 'Viagens', statRating: 'Avaliação', statPhone: 'Telefone',
    editProfileTitle: 'Editar Perfil', labelFullName: 'Nome completo', labelPhone: 'Telefone',
    cancel: 'Cancelar', save: 'Salvar', securityTitle: 'Segurança',
    currentPass: 'Senha atual', newPass: 'Nova senha', confirmPass: 'Confirmar nova senha',
    updatePass: 'Atualizar senha', paymentsTitle: 'Pagamentos',
    noPayment: 'Nenhum método de pagamento cadastrado', addPayment: '+ Adicionar método',
    tripsTitle: 'Histórico de Viagens', noTrips: 'Nenhuma viagem realizada ainda',
    notifsTitle: 'Notificações', promoNotif: 'Promoções', promoSub: 'Descontos e ofertas especiais',
    tripNotif: 'Status da viagem', tripSub: 'Atualizações em tempo real',
    emailNotif: 'E-mail', emailSub: 'Recebimentos por e-mail',
    settingsTitle: 'Configurações', darkMode: 'Modo escuro', darkModeSub: 'Interface no tema escuro',
    langLabel: 'Idioma', langSub: 'Selecione o idioma do app',
    deleteAccount: 'Excluir conta',
    deleteConfirm: 'Tem certeza que deseja excluir sua conta? Esta ação é irreversível.',
    deleteSupport: 'Entre em contato com o suporte para excluir sua conta.',
    forgotTitle: 'Recuperar Senha',
    forgotDesc: 'Digite seu e-mail e enviaremos um link para redefinir sua senha.',
    sendLink: 'Enviar link', addPlaceTitle: 'Adicionar Lugar', chooseIcon: 'Escolha um ícone',
    placeName: 'Nome do lugar', placeAddress: 'Endereço',
    add: 'Adicionar',
    toastFillEmail: 'Preencha email e senha', toastFillAll: 'Preencha todos os campos.',
    toastPasswordsDiff: 'As senhas não coincidem.', toastPassShort: 'A nova senha precisa ter ao menos 6 caracteres.',
    toastPassUpdated: 'Senha atualizada com sucesso!', toastProfileUpdated: 'Perfil atualizado!',
    toastPlaceAdded: 'Lugar adicionado com sucesso!', toastFillNameAddr: 'Preencha nome e endereço',
    toastNameEmpty: 'O nome não pode ficar vazio.', toastPhotoUpdated: 'Foto atualizada com sucesso!',
    toastPhotoError: 'Erro ao salvar foto', toastPrefsSaved: 'Preferências salvas',
    toastEmailRequired: 'Digite seu e-mail.', toastLinkSent: 'Link enviado para ',
    toastLocationError: 'Não foi possível obter sua localização',
    toastLocationObtained: 'Localização obtida!', toastEnterDest: 'Digite o destino',
    myLocation: 'Minha localização', locating: 'Localizando...',
    fromLabel: 'De: ',
    paymentAdded: 'Método de pagamento adicionado!',
    cardRequired: 'Preencha os dados do cartão',
    pixRequired: 'Digite a chave PIX',
    locationPermissionDenied: 'Permita o acesso à localização nas configurações.',
    locationUnavailable: 'Localização indisponível. Tente novamente.',
    locationTimeout: 'Tempo limite excedido. Tente novamente.',
    noSavedPlaces: 'Nenhum lugar salvo'
  },
  en: {
    loginSub: 'Log in to continue', signupSub: 'Create your account to continue',
    tabLogin: 'Login', tabSignup: 'Sign Up', labelName: 'Name', labelEmail: 'Email', labelPass: 'Password',
    btnEnter: 'Login', btnSignup: 'Sign Up', forgotPass: 'Forgot password?',
    noAccount: "Don't have an account? ", hasAccount: 'Already have an account? ',
    registerLink: 'Sign Up', loginLink: 'Login', orWith: 'Or continue with',
    greeting: 'Where are you going today?', searchPlaceholder: 'Search destination...',
    savedPlaces: 'Saved places', addPlace: '+ Add', navHome: 'Home', navAccount: 'Account',
    searchTitle: 'Where to?', originPlaceholder: 'Your current location', destPlaceholder: 'Where to?',
    searchBtn: 'Search ride', popularDests: 'Popular destinations',
    recentHistory: 'History', noResults: 'No results found',
    noResultsSub: 'Press "Search ride" to continue',
    chooseTransport: 'Choose your transport', tripOriginLabel: 'Origin', tripDestLabel: 'Destination',
    confirmTrip: 'Confirm ride', lookingDriver: 'Please wait while we find a nearby driver...',
    tripConfirmed: '✅ Ride confirmed!', driverWay: 'Ride confirmed! Driver on the way.',
    editProfile: 'Edit profile', accountMenu: 'Account', accountDesc: 'Personal data and preferences',
    paymentsMenu: 'Payments', paymentsDesc: 'Payment methods',
    securityMenu: 'Security', securityDesc: 'Password and authentication',
    tripsMenu: 'Trips', tripsDesc: 'Trip history',
    notifsMenu: 'Notifications', notifsDesc: 'Notification preferences',
    settingsMenu: 'Settings', settingsDesc: 'App settings',
    logout: 'Logout', logoutSub: 'Log out of account',
    statTrips: 'Trips', statRating: 'Rating', statPhone: 'Phone',
    editProfileTitle: 'Edit Profile', labelFullName: 'Full name', labelPhone: 'Phone',
    cancel: 'Cancel', save: 'Save', securityTitle: 'Security',
    currentPass: 'Current password', newPass: 'New password', confirmPass: 'Confirm new password',
    updatePass: 'Update password', paymentsTitle: 'Payments',
    noPayment: 'No payment method registered', addPayment: '+ Add method',
    tripsTitle: 'Trip History', noTrips: 'No trips yet',
    notifsTitle: 'Notifications', promoNotif: 'Promotions', promoSub: 'Discounts and special offers',
    tripNotif: 'Trip status', tripSub: 'Real-time updates',
    emailNotif: 'E-mail', emailSub: 'Email notifications',
    settingsTitle: 'Settings', darkMode: 'Dark mode', darkModeSub: 'Dark theme interface',
    langLabel: 'Language', langSub: 'Select app language',
    deleteAccount: 'Delete account',
    deleteConfirm: 'Are you sure you want to delete your account? This action is irreversible.',
    deleteSupport: 'Please contact support to delete your account.',
    forgotTitle: 'Reset Password',
    forgotDesc: 'Enter your email and we will send you a reset link.',
    sendLink: 'Send link', addPlaceTitle: 'Add Place', chooseIcon: 'Choose an icon',
    placeName: 'Place name', placeAddress: 'Address',
    add: 'Add',
    toastFillEmail: 'Fill in email and password', toastFillAll: 'Fill in all fields.',
    toastPasswordsDiff: "Passwords don't match.", toastPassShort: 'New password must be at least 6 characters.',
    toastPassUpdated: 'Password updated!', toastProfileUpdated: 'Profile updated!',
    toastPlaceAdded: 'Place added!', toastFillNameAddr: 'Fill in name and address',
    toastNameEmpty: 'Name cannot be empty.', toastPhotoUpdated: 'Photo updated!',
    toastPhotoError: 'Error saving photo', toastPrefsSaved: 'Preferences saved',
    toastEmailRequired: 'Enter your email.', toastLinkSent: 'Link sent to ',
    toastLocationError: 'Could not get your location',
    toastLocationObtained: 'Location obtained!', toastEnterDest: 'Enter destination',
    myLocation: 'My location', locating: 'Locating...',
    fromLabel: 'From: ',
    paymentAdded: 'Payment method added!',
    cardRequired: 'Please fill in card details',
    pixRequired: 'Please enter PIX key',
    locationPermissionDenied: 'Please allow location access in settings.',
    locationUnavailable: 'Location unavailable. Please try again.',
    locationTimeout: 'Timeout exceeded. Please try again.',
    noSavedPlaces: 'No saved places'
  },
  es: {
    loginSub: 'Inicia sesión para continuar', signupSub: 'Crea tu cuenta para continuar',
    tabLogin: 'Entrar', tabSignup: 'Registrarse', labelName: 'Nombre', labelEmail: 'Correo', labelPass: 'Contraseña',
    btnEnter: 'Entrar', btnSignup: 'Registrarse', forgotPass: '¿Olvidaste tu contraseña?',
    noAccount: '¿No tienes cuenta? ', hasAccount: '¿Ya tienes cuenta? ',
    registerLink: 'Regístrate', loginLink: 'Iniciar sesión', orWith: 'O continúa con',
    greeting: '¿A dónde vas hoy?', searchPlaceholder: 'Buscar destino...',
    savedPlaces: 'Lugares guardados', addPlace: '+ Agregar', navHome: 'Inicio', navAccount: 'Cuenta',
    searchTitle: '¿A dónde?', originPlaceholder: 'Tu ubicación actual', destPlaceholder: '¿A dónde?',
    searchBtn: 'Buscar viaje', popularDests: 'Destinos populares',
    recentHistory: 'Historial', noResults: 'Sin resultados',
    noResultsSub: 'Presiona "Buscar viaje" para continuar',
    chooseTransport: 'Elige tu transporte', tripOriginLabel: 'Origen', tripDestLabel: 'Destino',
    confirmTrip: 'Confirmar viaje', lookingDriver: 'Espera mientras encontramos un conductor cercano...',
    tripConfirmed: '✅ ¡Viaje confirmado!', driverWay: '¡Viaje confirmado! Conductor en camino.',
    editProfile: 'Editar perfil', accountMenu: 'Cuenta', accountDesc: 'Datos personales y preferencias',
    paymentsMenu: 'Pagos', paymentsDesc: 'Métodos de pago',
    securityMenu: 'Seguridad', securityDesc: 'Contraseña y autenticación',
    tripsMenu: 'Viajes', tripsDesc: 'Historial de viajes',
    notifsMenu: 'Notificaciones', notifsDesc: 'Preferencias de notificación',
    settingsMenu: 'Configuración', settingsDesc: 'Configuración de la aplicación',
    logout: 'Salir', logoutSub: 'Cerrar sesión',
    statTrips: 'Viajes', statRating: 'Calificación', statPhone: 'Teléfono',
    editProfileTitle: 'Editar Perfil', labelFullName: 'Nombre completo', labelPhone: 'Teléfono',
    cancel: 'Cancelar', save: 'Guardar', securityTitle: 'Seguridad',
    currentPass: 'Contraseña actual', newPass: 'Nueva contraseña', confirmPass: 'Confirmar contraseña',
    updatePass: 'Actualizar contraseña', paymentsTitle: 'Pagos',
    noPayment: 'Ningún método de pago registrado', addPayment: '+ Agregar método',
    tripsTitle: 'Historial de Viajes', noTrips: 'Ningún viaje realizado aún',
    notifsTitle: 'Notificaciones', promoNotif: 'Promociones', promoSub: 'Descuentos y ofertas especiales',
    tripNotif: 'Estado del viaje', tripSub: 'Actualizaciones en tiempo real',
    emailNotif: 'Correo', emailSub: 'Notificaciones por correo',
    settingsTitle: 'Configuración', darkMode: 'Modo oscuro', darkModeSub: 'Interfaz con tema oscuro',
    langLabel: 'Idioma', langSub: 'Selecciona el idioma de la app',
    deleteAccount: 'Eliminar cuenta',
    deleteConfirm: '¿Estás seguro de eliminar tu cuenta? Esta acción es irreversible.',
    deleteSupport: 'Contacta con soporte para eliminar tu cuenta.',
    forgotTitle: 'Recuperar Contraseña',
    forgotDesc: 'Escribe tu correo y te enviaremos un enlace de restablecimiento.',
    sendLink: 'Enviar enlace', addPlaceTitle: 'Agregar Lugar', chooseIcon: 'Elige un ícono',
    placeName: 'Nombre del lugar', placeAddress: 'Dirección',
    add: 'Agregar',
    toastFillEmail: 'Completa correo y contraseña', toastFillAll: 'Completa todos los campos.',
    toastPasswordsDiff: 'Las contraseñas no coinciden.', toastPassShort: 'Mínimo 6 caracteres.',
    toastPassUpdated: '¡Contraseña actualizada!', toastProfileUpdated: '¡Perfil actualizado!',
    toastPlaceAdded: '¡Lugar agregado!', toastFillNameAddr: 'Completa nombre y dirección',
    toastNameEmpty: 'El nombre no puede estar vacío.', toastPhotoUpdated: '¡Foto actualizada!',
    toastPhotoError: 'Error al guardar foto', toastPrefsSaved: 'Preferencias guardadas',
    toastEmailRequired: 'Escribe tu correo.', toastLinkSent: 'Enlace enviado a ',
    toastLocationError: 'No se pudo obtener tu ubicación',
    toastLocationObtained: '¡Ubicación obtenida!', toastEnterDest: 'Escribe el destino',
    myLocation: 'Mi ubicación', locating: 'Localizando...',
    fromLabel: 'De: ',
    paymentAdded: '¡Método de pago agregado!',
    cardRequired: 'Complete los datos de la tarjeta',
    pixRequired: 'Ingrese la clave PIX',
    locationPermissionDenied: 'Permita el acceso a la ubicación en configuración.',
    locationUnavailable: 'Ubicación no disponible. Intente nuevamente.',
    locationTimeout: 'Tiempo de espera agotado. Intente nuevamente.',
    noSavedPlaces: 'Ningún lugar guardado'
  }
};

let currentLang = localStorage.getItem('zunoLang') || 'pt';
let i18n = translations[currentLang];

// ═══════════════════════════════════════
// ESTADO GLOBAL
// ═══════════════════════════════════════
let state = {
  user: null,
  currentScreen: 'login',
  destination: '',
  origin: '',
  selectedVehicle: 'popular',
  confirming: false,
  savedPlaces: [],
  selectedEmoji: '📍',
  isSignup: false,
  tripsHistory: [],
  isDark: true,
  paymentMethods: []
};

const vehicles = [
  { id: 'popular', name: 'Carro Popular', icon: '🚗', price: 'R$ 15,00', eta: '3 min', desc: 'Opção econômica', cap: '4 passageiros' },
  { id: 'comfort', name: 'Conforto', icon: '🚘', price: 'R$ 22,00', eta: '5 min', desc: 'Carros mais novos', cap: '4 passageiros' },
  { id: 'motorcycle', name: 'Motocicleta', icon: '🏍️', price: 'R$ 10,00', eta: '2 min', desc: 'Mais rápido', cap: '1 passageiro' },
  { id: 'xl', name: 'Zuno XL', icon: '🚙', price: 'R$ 28,00', eta: '6 min', desc: 'Para grupos', cap: '6 passageiros' },
  { id: 'public', name: 'Transporte Público', icon: '🚌', price: 'R$ 7,00', eta: '8 min', desc: 'Rota de ônibus', cap: 'Múltiplos' }
];

const popularDests = [
  { name: 'Shopping Center', address: 'Av. Paulista, 1000' },
  { name: 'Aeroporto Internacional', address: 'Rod. Hélio Smidt, s/n' },
  { name: 'Centro Histórico', address: 'Praça da República' },
  { name: 'Estação de Metrô Central', address: 'Av. São João, 200' },
  { name: 'Hospital São Lucas', address: 'Rua dos Médicos, 500' },
  { name: 'Universidade Estadual', address: 'Campus Principal' }
];

const fictionalHistory = [
  { destination: 'Shopping Center', origin: 'Rua das Flores, 123', vehicle: 'Carro Popular', price: 'R$ 15,00', date: '29/03/2026 14:32', icon: '🛒' },
  { destination: 'Aeroporto Internacional', origin: 'Av. Paulista, 500', vehicle: 'Conforto', price: 'R$ 38,00', date: '25/03/2026 07:15', icon: '✈️' },
  { destination: 'Hospital São Lucas', origin: 'Casa da Vovó', vehicle: 'Carro Popular', price: 'R$ 18,00', date: '20/03/2026 09:45', icon: '🏥' },
  { destination: 'Universidade Estadual', origin: 'Av. Brasil, 200', vehicle: 'Motocicleta', price: 'R$ 10,00', date: '15/03/2026 07:50', icon: '🎓' },
  { destination: 'Centro Histórico', origin: 'Rua das Flores, 123', vehicle: 'Zuno XL', price: 'R$ 28,00', date: '10/03/2026 19:20', icon: '🏛️' },
];

const emojis = ['📍', '🏠', '⭐', '💼', '🏢', '🏥', '🎓', '🏋️', '🍽️', '☕', '🛒', '✈️'];

// ═══════════════════════════════════════
// UTILITÁRIOS
// ═══════════════════════════════════════
function showToast(msg) {
  let toast = document.getElementById('zuno-toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'zuno-toast';
    toast.style.cssText = 'position:fixed;bottom:90px;left:50%;transform:translateX(-50%);background:#333;color:#fff;padding:10px 20px;border-radius:20px;font-size:13px;z-index:9999;white-space:nowrap;box-shadow:0 4px 12px rgba(0,0,0,0.4);transition:opacity 0.3s;';
    document.body.appendChild(toast);
  }
  toast.textContent = msg;
  toast.style.opacity = '1';
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => { toast.style.opacity = '0'; }, 2500);
}

function setText(id, txt) { 
  const el = document.getElementById(id); 
  if (el && txt) el.textContent = txt; 
}

// ═══════════════════════════════════════
// GEOLOCATION - VERSÃO CORRIGIDA
// ═══════════════════════════════════════

// Função para construir endereço preciso com rua e número
function buildPreciseAddress(data) {
  const address = data.address || {};
  
  // Pegar componentes do endereço
  const road = address.road || address.street || address.pedestrian || address.path || '';
  const houseNumber = address.house_number || '';
  const suburb = address.suburb || address.neighbourhood || address.quarter || '';
  const city = address.city || address.town || address.village || address.municipality || '';
  const state = address.state || '';
  
  let parts = [];
  
  // Montar endereço com rua e número
  if (road) {
    let streetPart = road;
    if (houseNumber) {
      streetPart += `, ${houseNumber}`;
    }
    parts.push(streetPart);
  } else if (houseNumber) {
    parts.push(houseNumber);
  }
  
  // Adicionar bairro
  if (suburb) {
    parts.push(suburb);
  }
  
  // Adicionar cidade
  if (city) {
    parts.push(city);
  } else if (state) {
    parts.push(state);
  }
  
  // Se não conseguiu montar um endereço completo, usa display_name
  if (parts.length === 0 && data.display_name) {
    return data.display_name.split(',').slice(0, 3).join(', ').trim();
  }
  
  return parts.join(' - ').trim();
}

// Função para obter endereço completo do resultado Nominatim
function getFullAddressFromResult(result) {
  const address = result.address || {};
  
  const road = address.road || address.street || '';
  const houseNumber = address.house_number || '';
  const suburb = address.suburb || address.neighbourhood || '';
  const city = address.city || address.town || '';
  
  let parts = [];
  
  if (road) {
    let streetPart = road;
    if (houseNumber) {
      streetPart += `, ${houseNumber}`;
    }
    parts.push(streetPart);
  }
  
  if (suburb) parts.push(suburb);
  if (city) parts.push(city);
  
  if (parts.length === 0 && result.display_name) {
    return result.display_name.split(',').slice(0, 3).join(', ').trim();
  }
  
  return parts.join(' - ');
}

// Função para usar localização atual (CORRIGIDA)
function useMyLocation() {
  const originField = document.getElementById('origin-field');
  if (!originField) return;
  
  originField.value = i18n.locating;
  originField.disabled = true;

  if (!navigator.geolocation) {
    originField.value = '';
    originField.disabled = false;
    showToast(i18n.toastLocationError);
    return;
  }

  navigator.geolocation.getCurrentPosition(
    async (pos) => {
      const { latitude, longitude } = pos.coords;
      
      try {
        const res = await fetch(
          `https://nominatim.openstreetmap.org/reverse?` +
          `lat=${latitude}&lon=${longitude}&` +
          `format=json&` +
          `addressdetails=1&` +
          `accept-language=${currentLang}&` +
          `zoom=18&` +
          `extratags=1`
        );
        
        const data = await res.json();
        const preciseAddress = buildPreciseAddress(data);
        
        if (preciseAddress && preciseAddress !== '') {
          originField.value = preciseAddress;
        } else {
          originField.value = `${latitude.toFixed(6)}, ${longitude.toFixed(6)}`;
        }
        
        state.origin = originField.value;
        showToast(i18n.toastLocationObtained);
        
      } catch (error) {
        console.error('Erro ao obter endereço:', error);
        originField.value = `${latitude.toFixed(6)}, ${longitude.toFixed(6)}`;
        state.origin = originField.value;
        showToast(i18n.toastLocationObtained);
      }
      
      originField.disabled = false;
    },
    (error) => {
      console.error('Erro de geolocalização:', error);
      originField.value = '';
      originField.disabled = false;
      
      let errorMsg = i18n.toastLocationError;
      if (error.code === 1) errorMsg = i18n.locationPermissionDenied;
      else if (error.code === 2) errorMsg = i18n.locationUnavailable;
      else if (error.code === 3) errorMsg = i18n.locationTimeout;
      
      showToast(errorMsg);
    },
    { 
      timeout: 10000, 
      enableHighAccuracy: true, 
      maximumAge: 0 
    }
  );
}

// Localização automática na tela de busca
function tryAutoLocation() {
  const originField = document.getElementById('origin-field');
  if (!originField || originField.value) return;
  if (!navigator.geolocation) return;
  
  navigator.geolocation.getCurrentPosition(
    async (pos) => {
      const { latitude, longitude } = pos.coords;
      try {
        const res = await fetch(
          `https://nominatim.openstreetmap.org/reverse?` +
          `lat=${latitude}&lon=${longitude}&` +
          `format=json&` +
          `addressdetails=1&` +
          `accept-language=${currentLang}&` +
          `zoom=18`
        );
        
        const data = await res.json();
        const addr = buildPreciseAddress(data);
        
        if (originField && !originField.value && addr) {
          originField.value = addr;
          state.origin = addr;
        } else if (originField && !originField.value) {
          originField.value = `${latitude.toFixed(6)}, ${longitude.toFixed(6)}`;
          state.origin = originField.value;
        }
      } catch (error) {
        console.error('Erro na localização automática:', error);
        if (originField && !originField.value) {
          originField.value = `${latitude.toFixed(6)}, ${longitude.toFixed(6)}`;
          state.origin = originField.value;
        }
      }
    },
    (error) => {
      console.error('Erro na localização automática:', error);
    },
    { timeout: 8000, enableHighAccuracy: true, maximumAge: 0 }
  );
}

// Função para usar localização no modal de edição de rota
function useTripEditLocation() {
  const input = document.getElementById('trip-edit-input');
  if (!input) return;
  
  input.value = i18n.locating;
  input.disabled = true;

  if (!navigator.geolocation) {
    input.value = '';
    input.disabled = false;
    showToast(i18n.toastLocationError);
    return;
  }

  navigator.geolocation.getCurrentPosition(
    async (pos) => {
      const { latitude, longitude } = pos.coords;
      
      try {
        const res = await fetch(
          `https://nominatim.openstreetmap.org/reverse?` +
          `lat=${latitude}&lon=${longitude}&` +
          `format=json&` +
          `addressdetails=1&` +
          `accept-language=${currentLang}&` +
          `zoom=18`
        );
        
        const data = await res.json();
        const addr = buildPreciseAddress(data);
        
        if (addr && addr !== '') {
          input.value = addr;
        } else {
          input.value = `${latitude.toFixed(6)}, ${longitude.toFixed(6)}`;
        }
        
        showToast(i18n.toastLocationObtained);
        renderTripEditSuggestions(input.value);
        
      } catch (error) {
        console.error('Erro ao obter endereço:', error);
        input.value = `${latitude.toFixed(6)}, ${longitude.toFixed(6)}`;
        showToast(i18n.toastLocationObtained);
      }
      
      input.disabled = false;
    },
    (error) => {
      console.error('Erro de geolocalização:', error);
      input.value = '';
      input.disabled = false;
      
      let errorMsg = i18n.toastLocationError;
      if (error.code === 1) errorMsg = i18n.locationPermissionDenied;
      else if (error.code === 2) errorMsg = i18n.locationUnavailable;
      else if (error.code === 3) errorMsg = i18n.locationTimeout;
      
      showToast(errorMsg);
    },
    { 
      timeout: 10000, 
      enableHighAccuracy: true, 
      maximumAge: 0 
    }
  );
}

// ═══════════════════════════════════════
// TEMA (DARK/LIGHT)
// ═══════════════════════════════════════
function initTheme() {
  const saved = localStorage.getItem('zunoTheme');
  state.isDark = saved !== 'light';
  applyTheme();
  const toggle = document.getElementById('setting-dark');
  if (toggle) toggle.checked = state.isDark;
}

function applyTheme() {
  document.body.classList.toggle('light-mode', !state.isDark);
  // Sincroniza o background do body fora do #app
  document.body.style.background = state.isDark ? '#1d1d22' : '#e8e8ef';
}

function toggleDarkMode(isDark) {
  state.isDark = isDark;
  localStorage.setItem('zunoTheme', isDark ? 'dark' : 'light');
  applyTheme();
}

// ═══════════════════════════════════════
// IDIOMA
// ═══════════════════════════════════════
function setLanguage(lang) {
  currentLang = lang;
  i18n = translations[lang];
  localStorage.setItem('zunoLang', lang);
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.lang === lang);
  });
  applyTranslations();
}

function applyTranslations() {
  // ── Login screen ──
  const loginSubtitle = document.getElementById('login-subtitle');
  if (loginSubtitle) loginSubtitle.textContent = state.isSignup ? i18n.signupSub : i18n.loginSub;
  const tabLoginBtn = document.getElementById('tab-login');
  if (tabLoginBtn) tabLoginBtn.textContent = i18n.tabLogin;
  const tabSignupBtn = document.getElementById('tab-signup');
  if (tabSignupBtn) tabSignupBtn.textContent = i18n.tabSignup;
  const btnPrimary = document.querySelector('.btn-primary');
  if (btnPrimary) btnPrimary.textContent = state.isSignup ? i18n.btnSignup : i18n.btnEnter;
  const switchText = document.getElementById('switch-text');
  if (switchText) switchText.textContent = state.isSignup ? i18n.hasAccount : i18n.noAccount;
  const switchBtn = document.getElementById('switch-btn');
  if (switchBtn) switchBtn.textContent = state.isSignup ? i18n.loginLink : i18n.registerLink;
  const forgotLink = document.getElementById('forgot-link');
  if (forgotLink) forgotLink.textContent = i18n.forgotPass;
  const dividerText = document.querySelector('.divider-text');
  if (dividerText) dividerText.textContent = i18n.orWith;
  // Login form labels
  const loginNameGroup = document.getElementById('signup-name-group');
  if (loginNameGroup) { const lbl = loginNameGroup.querySelector('.form-label'); if (lbl) lbl.textContent = i18n.labelName; }
  const loginEmailGroup = document.getElementById('login-email-group');
  if (loginEmailGroup) { const lbl = loginEmailGroup.querySelector('.form-label'); if (lbl) lbl.textContent = i18n.labelEmail; }
  const loginPassLabel = document.querySelector('#login-form .form-group:last-of-type .form-label');
  // (password label - covered above generally)

  // ── Bottom nav ──
  setText('nav-home-label', i18n.navHome);
  setText('nav-account-label', i18n.navAccount);

  // ── Home screen ──
  const greetingPara = document.querySelectorAll('#screen-home .greeting');
  if (greetingPara[1]) greetingPara[1].textContent = i18n.greeting;
  const searchBarSpan = document.querySelector('.search-bar-btn span');
  if (searchBarSpan) searchBarSpan.textContent = i18n.searchPlaceholder;
  const sectionSpan = document.querySelector('.section-header span');
  if (sectionSpan) sectionSpan.textContent = i18n.savedPlaces;
  const addBtn = document.querySelector('.add-place-btn');
  if (addBtn) addBtn.textContent = i18n.addPlace;
  
  // ── Search screen ──
  setText('search-header-title', i18n.searchTitle);
  const originField = document.getElementById('origin-field');
  if (originField && !originField.value) originField.placeholder = i18n.originPlaceholder;
  else if (originField) originField.placeholder = i18n.originPlaceholder;
  const searchField = document.getElementById('search-field');
  if (searchField) searchField.placeholder = i18n.destPlaceholder;
  setText('search-confirm-text', i18n.searchBtn);
  
  // ── Trip screen ──
  setText('trip-origin-label', i18n.tripOriginLabel);
  setText('trip-dest-label', i18n.tripDestLabel);
  setText('trip-title', i18n.chooseTransport);
  setText('confirm-btn-text', i18n.confirmTrip);
  const confirmNote = document.getElementById('confirm-note');
  if (confirmNote && confirmNote.style.display !== 'none') confirmNote.textContent = i18n.lookingDriver;
  
  // ── Profile screen ──
  const statLabels = document.querySelectorAll('.stat-label');
  if (statLabels[0]) statLabels[0].textContent = i18n.statTrips;
  if (statLabels[1]) statLabels[1].textContent = i18n.statRating;
  if (statLabels[2]) statLabels[2].textContent = i18n.statPhone;
  const editProfileBtn = document.querySelector('.edit-profile-btn');
  if (editProfileBtn) editProfileBtn.textContent = i18n.editProfile;
  const logoutLabel = document.querySelector('.logout-label');
  if (logoutLabel) logoutLabel.textContent = i18n.logout;
  const logoutSub = document.querySelector('.logout-sub');
  if (logoutSub) logoutSub.textContent = i18n.logoutSub;

  // Profile menu items
  setText('menu-account-name', i18n.accountMenu);
  setText('menu-account-desc', i18n.accountDesc);
  setText('menu-payments-name', i18n.paymentsMenu);
  setText('menu-payments-desc', i18n.paymentsDesc);
  setText('menu-security-name', i18n.securityMenu);
  setText('menu-security-desc', i18n.securityDesc);
  setText('menu-trips-name', i18n.tripsMenu);
  setText('menu-trips-desc', i18n.tripsDesc);
  setText('menu-notifs-name', i18n.notifsMenu);
  setText('menu-notifs-desc', i18n.notifsDesc);
  setText('menu-settings-name', i18n.settingsMenu);
  setText('menu-settings-desc', i18n.settingsDesc);
  
  // ── Settings modal ──
  setText('settings-title', i18n.settingsTitle);
  setText('s-darkmode-label', i18n.darkMode);
  setText('s-darkmode-sub', i18n.darkModeSub);
  setText('s-lang-label', i18n.langLabel);
  setText('s-lang-sub', i18n.langSub);
  setText('s-delete-label', i18n.deleteAccount);
  
  // ── Notifications modal ──
  setText('notif-modal-title', i18n.notifsTitle);
  setText('notif-promo-label', i18n.promoNotif);
  setText('notif-promo-sub', i18n.promoSub);
  setText('notif-trip-label', i18n.tripNotif);
  setText('notif-trip-sub', i18n.tripSub);
  setText('notif-email-label', i18n.emailNotif);
  setText('notif-email-sub', i18n.emailSub);
  
  // ── Trips modal ──
  setText('trips-modal-title', i18n.tripsTitle);
  
  // ── Add place modal ──
  setText('add-place-title', i18n.addPlaceTitle);
  setText('add-place-icon-label', i18n.chooseIcon);
  setText('add-place-name-label', i18n.placeName);
  setText('add-place-addr-label', i18n.placeAddress);
  setText('add-place-cancel-btn', i18n.cancel);
  setText('add-place-save-btn', i18n.add);
  
  // ── Edit profile modal ──
  setText('edit-profile-title', i18n.editProfileTitle);
  setText('edit-name-label', i18n.labelFullName);
  setText('edit-phone-label', i18n.labelPhone);
  setText('edit-profile-cancel-btn', i18n.cancel);
  setText('edit-profile-save-btn', i18n.save);
  
  // ── Security modal ──
  setText('security-title', i18n.securityTitle);
  setText('current-pass-label', i18n.currentPass);
  setText('new-pass-label', i18n.newPass);
  setText('confirm-pass-label', i18n.confirmPass);
  setText('security-cancel-btn', i18n.cancel);
  setText('security-save-btn', i18n.updatePass);
  
  // ── Payments modal ──
  setText('payments-title', i18n.paymentsTitle);
  const addPaymentBtnEl = document.getElementById('add-payment-btn');
  if (addPaymentBtnEl) addPaymentBtnEl.textContent = i18n.addPayment;
  
  // ── Add payment modal ──
  setText('add-payment-title', i18n.addPaymentModalTitle || (i18n.addPayment ? i18n.addPayment.replace('+ ', '') : 'Adicionar Pagamento'));
  setText('add-payment-cancel-btn', i18n.cancel);
  setText('add-payment-save-btn', i18n.add);
  
  // ── Forgot password modal ──
  setText('forgot-modal-title', i18n.forgotTitle);
  setText('forgot-modal-desc', i18n.forgotDesc);
  setText('forgot-email-label', i18n.labelEmail);
  setText('forgot-cancel-btn', i18n.cancel);
  setText('forgot-send-btn', i18n.sendLink);
  
  // ── Trip edit modal ──
  const tripEditInput = document.getElementById('trip-edit-input');
  if (tripEditInput) tripEditInput.placeholder = i18n.placeAddress || 'Endereço';
  const tripEditCancelBtn = document.querySelector('#trip-edit-modal .btn-cancel');
  if (tripEditCancelBtn) tripEditCancelBtn.textContent = i18n.cancel;
  const tripEditSaveBtn = document.querySelector('#trip-edit-modal .btn-save');
  if (tripEditSaveBtn) tripEditSaveBtn.textContent = i18n.confirmTrip ? i18n.confirmTrip.split(' ')[0] : 'Confirmar';

  // ── PWA banner ──
  const installStrong = document.querySelector('.install-text strong');
  if (installStrong) installStrong.textContent = i18n.installTitle || 'Instalar Zuno';
}

// ═══════════════════════════════════════
// NAVEGAÇÃO
// ═══════════════════════════════════════
function navigate(screen, dest) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  const targetScreen = document.getElementById('screen-' + screen);
  if (targetScreen) targetScreen.classList.add('active');
  state.currentScreen = screen;

  if (screen === 'trip' && dest) {
    state.destination = dest;
    renderTrip();
  }

  if (screen === 'home') {
    renderSavedPlaces();
    if (state.user) {
      setText('greeting-name', state.user.name.split(' ')[0]);
    }
    updateAvatarHome();
  }

  if (screen === 'profile' && state.user) {
    setText('profile-name', state.user.name);
    setText('profile-email', state.user.email);
    if (state.user.phone) setText('stat-phone', state.user.phone);
    if (state.user.trips !== undefined) setText('stat-trips', state.user.trips);
    updateAvatarProfile();
  }

  if (screen === 'search') {
    renderSearch('');
    const sf = document.getElementById('search-field');
    if (sf) sf.value = '';
    const cb = document.getElementById('clear-btn');
    if (cb) cb.style.display = 'none';
    const scb = document.getElementById('search-confirm-btn');
    if (scb) scb.style.display = 'none';
    setTimeout(() => {
      if (sf) sf.focus();
      tryAutoLocation();
    }, 120);
  }
}

// ═══════════════════════════════════════
// AVATAR / FOTO
// ═══════════════════════════════════════
function updateAvatarProfile() {
  const inner = document.getElementById('avatar-inner');
  if (!inner) return;
  if (state.user && state.user.photoURL) {
    inner.innerHTML = '<img src="' + state.user.photoURL + '" alt="foto" style="width:100%;height:100%;object-fit:cover;border-radius:50%;">';
  } else {
    inner.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>';
  }
}

function updateAvatarHome() {
  const btn = document.getElementById('avatar-btn-home');
  if (!btn) return;
  if (state.user && state.user.photoURL) {
    btn.innerHTML = '<img src="' + state.user.photoURL + '" alt="foto" style="width:36px;height:36px;border-radius:50%;object-fit:cover;">';
  } else {
    btn.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>';
  }
}

async function handlePhotoUpload(event) {
  const file = event.target.files[0];
  if (!file || !state.user) return;
  try {
    const reader = new FileReader();
    reader.onload = (e) => {
      const photoBase64 = e.target.result;
      const photos = JSON.parse(localStorage.getItem('userPhotos') || '{}');
      photos[state.user.uid] = photoBase64;
      localStorage.setItem('userPhotos', JSON.stringify(photos));
      state.user.photoURL = photoBase64;
      updateAvatarProfile();
      updateAvatarHome();
      showToast(i18n.toastPhotoUpdated);
    };
    reader.readAsDataURL(file);
  } catch { 
    showToast(i18n.toastPhotoError); 
  }
  event.target.value = '';
}

// ═══════════════════════════════════════
// LOGIN / AUTH
// ═══════════════════════════════════════
function switchTab(tab) {
  state.isSignup = tab === 'signup';
  document.getElementById('tab-login').classList.toggle('active', tab === 'login');
  document.getElementById('tab-signup').classList.toggle('active', tab === 'signup');
  const nameGroup = document.getElementById('signup-name-group');
  if (nameGroup) nameGroup.style.display = state.isSignup ? 'block' : 'none';
  const socialSection = document.getElementById('social-section');
  if (socialSection) socialSection.style.display = state.isSignup ? 'none' : 'block';
  const forgotLink = document.getElementById('forgot-link');
  if (forgotLink) forgotLink.style.display = state.isSignup ? 'none' : 'block';
  setText('login-subtitle', state.isSignup ? i18n.signupSub : i18n.loginSub);
  const btnPrimary = document.querySelector('.btn-primary');
  if (btnPrimary) btnPrimary.textContent = state.isSignup ? i18n.btnSignup : i18n.btnEnter;
  const switchText = document.getElementById('switch-text');
  if (switchText) switchText.textContent = state.isSignup ? i18n.hasAccount : i18n.noAccount;
  const switchBtn = document.getElementById('switch-btn');
  if (switchBtn) {
    switchBtn.textContent = state.isSignup ? i18n.loginLink : i18n.registerLink;
    switchBtn.onclick = () => switchTab(state.isSignup ? 'login' : 'signup');
  }
}

function togglePassword() {
  const inp = document.getElementById('login-password');
  if (!inp) return;
  const visible = inp.type === 'text';
  inp.type = visible ? 'password' : 'text';
  const eyeIcon = document.getElementById('eye-icon');
  if (eyeIcon) {
    eyeIcon.innerHTML = visible
      ? '<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>'
      : '<path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/>';
  }
}

async function handleLogin() {
  const email = document.getElementById('login-email').value.trim();
  const password = document.getElementById('login-password').value;
  if (!email || !password) { showToast(i18n.toastFillEmail); return; }
  try {
    const cred = await signInWithEmailAndPassword(auth, email, password);
    const userDoc = await getDoc(doc(db, 'users', cred.user.uid));
    let userData = userDoc.data();
    if (!userData) {
      userData = { name: email.split('@')[0], email: cred.user.email, phone: '', photoURL: '', trips: 0, tripsHistory: [], savedPlaces: [] };
      await setDoc(doc(db, 'users', cred.user.uid), userData);
    }
    state.user = {
      uid: cred.user.uid,
      name: userData.name,
      email: cred.user.email,
      phone: userData.phone || '',
      photoURL: userData.photoURL || '',
      trips: userData.trips || 0
    };
    state.tripsHistory = userData.tripsHistory ? [...userData.tripsHistory] : [...fictionalHistory];
    state.savedPlaces = userData.savedPlaces || [];
    loadUserPhoto();
    renderSavedPlaces();
    navigate('home');
  } catch (err) { 
    showToast('Erro ao entrar: ' + err.message); 
  }
}

async function handleSignup() {
  const name = document.getElementById('login-name').value.trim();
  const email = document.getElementById('login-email').value.trim();
  const password = document.getElementById('login-password').value;
  if (!name || !email || !password) { showToast(i18n.toastFillAll); return; }
  try {
    const cred = await createUserWithEmailAndPassword(auth, email, password);
    await setDoc(doc(db, 'users', cred.user.uid), {
      name, email, phone: '', photoURL: '', trips: 0,
      tripsHistory: [], savedPlaces: [], createdAt: new Date()
    });
    state.user = { uid: cred.user.uid, name, email, phone: '', photoURL: '', trips: 0 };
    state.tripsHistory = [];
    state.savedPlaces = [];
    setText('greeting-name', name.split(' ')[0]);
    renderSavedPlaces();
    navigate('home');
  } catch (err) { 
    showToast('Erro ao cadastrar: ' + err.message); 
  }
}

async function handleLogout() {
  await signOut(auth);
  state.user = null;
  state.tripsHistory = [];
  navigate('login');
}

function loadUserPhoto() {
  if (!state.user) return;
  const photos = JSON.parse(localStorage.getItem('userPhotos') || '{}');
  const photoBase64 = photos[state.user.uid];
  if (photoBase64) { 
    state.user.photoURL = photoBase64; 
    updateAvatarProfile(); 
    updateAvatarHome(); 
  }
}

// ═══════════════════════════════════════
// EDIT PROFILE
// ═══════════════════════════════════════
function openEditProfileModal() {
  document.getElementById('edit-name').value = state.user ? state.user.name : '';
  document.getElementById('edit-phone').value = state.user ? (state.user.phone || '') : '';
  document.getElementById('edit-profile-modal').classList.add('open');
}
function closeEditProfileModal() { 
  document.getElementById('edit-profile-modal').classList.remove('open'); 
}
async function saveEditProfile() {
  const name = document.getElementById('edit-name').value.trim();
  const phone = document.getElementById('edit-phone').value.trim();
  if (!name) { showToast(i18n.toastNameEmpty); return; }
  try {
    const uid = auth.currentUser.uid;
    await updateDoc(doc(db, 'users', uid), { name, phone });
    state.user.name = name;
    state.user.phone = phone;
    setText('profile-name', name);
    setText('greeting-name', name.split(' ')[0]);
    if (phone) setText('stat-phone', phone);
    closeEditProfileModal();
    showToast(i18n.toastProfileUpdated);
  } catch (err) { 
    showToast('Erro: ' + err.message); 
  }
}

// ═══════════════════════════════════════
// SECURITY
// ═══════════════════════════════════════
function openSecurityModal() {
  ['current-password', 'new-password', 'confirm-password'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.value = '';
  });
  document.getElementById('security-modal').classList.add('open');
}
function closeSecurityModal() { 
  document.getElementById('security-modal').classList.remove('open'); 
}
async function saveNewPassword() {
  const currentPwd = document.getElementById('current-password').value;
  const newPwd = document.getElementById('new-password').value;
  const confirmPwd = document.getElementById('confirm-password').value;
  if (!currentPwd || !newPwd || !confirmPwd) { showToast(i18n.toastFillAll); return; }
  if (newPwd !== confirmPwd) { showToast(i18n.toastPasswordsDiff); return; }
  if (newPwd.length < 6) { showToast(i18n.toastPassShort); return; }
  try {
    const user = auth.currentUser;
    const credential = EmailAuthProvider.credential(user.email, currentPwd);
    await reauthenticateWithCredential(user, credential);
    await updatePassword(user, newPwd);
    closeSecurityModal();
    showToast(i18n.toastPassUpdated);
  } catch (err) {
    if (err.code === 'auth/wrong-password') showToast('Senha atual incorreta.');
    else showToast('Erro: ' + err.message);
  }
}

// ═══════════════════════════════════════
// PAYMENTS
// ═══════════════════════════════════════
function openPaymentModal() {
  renderPaymentMethods();
  document.getElementById('payment-modal').classList.add('open');
}
function closePaymentModal() { 
  document.getElementById('payment-modal').classList.remove('open'); 
}

function renderPaymentMethods() {
  const container = document.getElementById('payment-list');
  if (!container) return;
  
  if (!state.paymentMethods || state.paymentMethods.length === 0) {
    container.innerHTML = `
      <div style="text-align:center;padding:24px 0;color:var(--text-3);font-size:14px;">
        <div style="font-size:36px;margin-bottom:8px;">💳</div>
        ${i18n.noPayment}
      </div>
    `;
    return;
  }
  
  container.innerHTML = state.paymentMethods.map(method => `
    <div class="payment-card" style="display:flex;align-items:center;gap:12px;padding:12px;background:var(--bg-2);border-radius:12px;margin-bottom:8px;">
      <div class="payment-icon" style="font-size:24px;">${method.type === 'pix' ? '💸' : '💳'}</div>
      <div style="flex:1;">
        <div style="font-weight:500;color:var(--text-1);">${method.label}</div>
        <div style="font-size:12px;color:var(--text-3);">${method.details}</div>
      </div>
      <button class="remove-payment" data-id="${method.id}" style="background:none;border:none;color:#ef4444;cursor:pointer;">✕</button>
    </div>
  `).join('');
  
  document.querySelectorAll('.remove-payment').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const id = btn.dataset.id;
      removePaymentMethod(id);
    });
  });
}

function removePaymentMethod(id) {
  state.paymentMethods = state.paymentMethods.filter(m => m.id !== id);
  localStorage.setItem('paymentMethods', JSON.stringify(state.paymentMethods));
  renderPaymentMethods();
  showToast('Método removido');
}

function openAddPaymentModal() {
  const modal = document.getElementById('add-payment-modal');
  if (!modal) return;
  
  document.getElementById('payment-type').value = 'credit';
  document.getElementById('card-number').value = '';
  document.getElementById('card-name').value = '';
  document.getElementById('card-expiry').value = '';
  document.getElementById('card-cvv').value = '';
  document.getElementById('pix-key').value = '';
  
  togglePaymentFields('credit');
  modal.classList.add('open');
}

function togglePaymentFields(type) {
  const cardFields = ['card-number-group', 'card-name-group', 'card-expiry-group', 'card-cvv-group'];
  const pixField = 'pix-key-group';
  
  if (type === 'pix') {
    cardFields.forEach(f => {
      const el = document.getElementById(f);
      if (el) el.style.display = 'none';
    });
    const pixEl = document.getElementById(pixField);
    if (pixEl) pixEl.style.display = 'block';
  } else {
    cardFields.forEach(f => {
      const el = document.getElementById(f);
      if (el) el.style.display = 'block';
    });
    const pixEl = document.getElementById(pixField);
    if (pixEl) pixEl.style.display = 'none';
  }
}

function savePaymentMethod() {
  const type = document.getElementById('payment-type').value;
  
  if (type === 'pix') {
    const pixKey = document.getElementById('pix-key').value.trim();
    if (!pixKey) {
      showToast(i18n.pixRequired);
      return;
    }
    
    const newMethod = {
      id: Date.now().toString(),
      type: 'pix',
      label: 'PIX',
      details: `Chave: ${pixKey.substring(0, 20)}${pixKey.length > 20 ? '...' : ''}`,
      fullKey: pixKey
    };
    
    state.paymentMethods = state.paymentMethods || [];
    state.paymentMethods.push(newMethod);
    localStorage.setItem('paymentMethods', JSON.stringify(state.paymentMethods));
    closeAddPaymentModal();
    renderPaymentMethods();
    showToast(i18n.paymentAdded);
    
  } else {
    const cardNumber = document.getElementById('card-number').value.trim();
    const cardName = document.getElementById('card-name').value.trim();
    const cardExpiry = document.getElementById('card-expiry').value.trim();
    const cardCvv = document.getElementById('card-cvv').value.trim();
    
    if (!cardNumber || !cardName || !cardExpiry || !cardCvv) {
      showToast(i18n.cardRequired);
      return;
    }
    
    const last4 = cardNumber.replace(/\s/g, '').slice(-4);
    const cardType = type === 'credit' ? 'Crédito' : 'Débito';
    
    const newMethod = {
      id: Date.now().toString(),
      type: type,
      label: `Cartão de ${cardType}`,
      details: `•••• ${last4} - ${cardName}`,
      last4: last4,
      cardName: cardName,
      expiry: cardExpiry
    };
    
    state.paymentMethods = state.paymentMethods || [];
    state.paymentMethods.push(newMethod);
    localStorage.setItem('paymentMethods', JSON.stringify(state.paymentMethods));
    closeAddPaymentModal();
    renderPaymentMethods();
    showToast(i18n.paymentAdded);
  }
}

function closeAddPaymentModal() {
  document.getElementById('add-payment-modal').classList.remove('open');
}

// ═══════════════════════════════════════
// TRIPS MODAL
// ═══════════════════════════════════════
function openTripsModal() {
  const tripsList = document.getElementById('trips-list');
  if (tripsList) {
    if (state.tripsHistory.length > 0) {
      tripsList.innerHTML = state.tripsHistory.map(trip => `
        <div class="trip-history-card" style="padding:12px 14px;border-bottom:1px solid var(--border);display:flex;gap:12px;">
          <div class="trip-history-icon" style="width:36px;height:36px;border-radius:10px;background:rgba(244,202,77,0.12);display:flex;align-items:center;justify-content:center;font-size:16px;">${trip.icon || '🚗'}</div>
          <div style="flex:1;">
            <div style="font-size:14px;font-weight:600;color:var(--text-1);">${trip.destination || 'Destino'}</div>
            <div style="font-size:12px;color:var(--text-3);">${i18n.fromLabel}${trip.origin || i18n.myLocation}</div>
            <div style="display:flex;gap:8px;margin-top:4px;">
              <span style="font-size:11px;color:var(--text-3);">${trip.date || ''}</span>
              <span style="font-size:11px;color:var(--text-3);">${trip.vehicle || ''}</span>
              <span style="font-size:12px;font-weight:700;color:var(--yellow);">${trip.price || ''}</span>
            </div>
          </div>
        </div>
      `).join('');
    } else {
      tripsList.innerHTML = '<div style="text-align:center;padding:24px 0;color:var(--text-3);font-size:14px;"><div style="font-size:36px;margin-bottom:8px;">🗺️</div>' + i18n.noTrips + '</div>';
    }
  }
  document.getElementById('trips-modal').classList.add('open');
}
function closeTripsModal() { 
  document.getElementById('trips-modal').classList.remove('open'); 
}

// ═══════════════════════════════════════
// NOTIFICATIONS MODAL
// ═══════════════════════════════════════
function openNotificationsModal() {
  const prefs = JSON.parse(localStorage.getItem('notifPrefs') || '{"promo":true,"trip":true,"email":false}');
  const promoCheck = document.getElementById('notif-promo');
  const tripCheck = document.getElementById('notif-trip');
  const emailCheck = document.getElementById('notif-email');
  if (promoCheck) promoCheck.checked = prefs.promo;
  if (tripCheck) tripCheck.checked = prefs.trip;
  if (emailCheck) emailCheck.checked = prefs.email;
  document.getElementById('notifications-modal').classList.add('open');
}
function closeNotificationsModal() { 
  document.getElementById('notifications-modal').classList.remove('open'); 
}
function saveNotifSettings() {
  const prefs = {
    promo: document.getElementById('notif-promo')?.checked || false,
    trip: document.getElementById('notif-trip')?.checked || false,
    email: document.getElementById('notif-email')?.checked || false,
  };
  localStorage.setItem('notifPrefs', JSON.stringify(prefs));
  showToast(i18n.toastPrefsSaved);
}

// ═══════════════════════════════════════
// SETTINGS MODAL
// ═══════════════════════════════════════
function openSettingsModal() {
  const toggle = document.getElementById('setting-dark');
  if (toggle) toggle.checked = state.isDark;
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.lang === currentLang);
  });
  document.getElementById('settings-modal').classList.add('open');
}
function closeSettingsModal() { 
  document.getElementById('settings-modal').classList.remove('open'); 
}

// ═══════════════════════════════════════
// FORGOT PASSWORD MODAL
// ═══════════════════════════════════════
function openForgotModal() {
  const loginEmail = document.getElementById('login-email');
  const forgotEmail = document.getElementById('forgot-email');
  if (forgotEmail && loginEmail) forgotEmail.value = loginEmail.value || '';
  document.getElementById('forgot-modal').classList.add('open');
}
function closeForgotModal() { 
  document.getElementById('forgot-modal').classList.remove('open'); 
}
async function sendPasswordReset() {
  const email = document.getElementById('forgot-email').value.trim();
  if (!email) { showToast(i18n.toastEmailRequired); return; }
  try {
    await sendPasswordResetEmail(auth, email);
    closeForgotModal();
    showToast(i18n.toastLinkSent + email);
  } catch (err) { 
    showToast('Erro: ' + err.message); 
  }
}

// ═══════════════════════════════════════
// SAVED PLACES
// ═══════════════════════════════════════
function renderSavedPlaces() {
  const list = document.getElementById('saved-places-list');
  if (!list) return;
  
  if (!state.savedPlaces || state.savedPlaces.length === 0) {
    list.innerHTML = `<div style="text-align:center;padding:40px 20px;color:var(--text-3);"><div style="font-size:36px;margin-bottom:12px;">📍</div><div>${i18n.noSavedPlaces || 'Nenhum lugar salvo'}</div></div>`;
    return;
  }
  list.innerHTML = state.savedPlaces.map((p) =>
    `<button class="place-card" data-place-idx="${state.savedPlaces.indexOf(p)}" style="width:100%;display:flex;align-items:center;gap:14px;padding:14px 16px;background:var(--bg-2);border:1px solid var(--border);border-radius:16px;margin-bottom:8px;cursor:pointer;">
      <div class="place-icon" style="width:42px;height:42px;border-radius:12px;background:var(--yellow);display:flex;align-items:center;justify-content:center;font-size:20px;">${p.icon}</div>
      <div class="place-info" style="flex:1;"><div class="place-name" style="font-weight:600;font-size:15px;color:var(--text-1);">${p.label}</div><div class="place-addr" style="font-size:12px;color:var(--text-3);">${p.address}</div></div>
      <svg class="place-arrow" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="9 18 15 12 9 6"/></svg>
    </button>`
  ).join('');
  
  document.querySelectorAll('.place-card').forEach(card => {
    card.onclick = (e) => {
      const idx = parseInt(card.dataset.placeIdx);
      const place = state.savedPlaces[idx];
      if (place) {
        navigate('search');
        setTimeout(() => {
          const sf = document.getElementById('search-field');
          if (sf) {
            sf.value = place.address;
            onSearchInput(place.address);
          }
        }, 100);
      }
    };
  });
}

// ═══════════════════════════════════════
// ADD PLACE MODAL
// ═══════════════════════════════════════
function openAddPlaceModal() {
  state.selectedEmoji = '📍';
  const labelInput = document.getElementById('place-label');
  const addressInput = document.getElementById('place-address');
  if (labelInput) labelInput.value = '';
  if (addressInput) addressInput.value = '';
  renderEmojiGrid();
  document.getElementById('add-place-modal').classList.add('open');
}
function closeAddPlaceModal() { 
  document.getElementById('add-place-modal').classList.remove('open'); 
}
function renderEmojiGrid() {
  const grid = document.getElementById('emoji-grid');
  if (!grid) return;
  grid.innerHTML = emojis.map(e => 
    `<button class="emoji-btn ${e === state.selectedEmoji ? 'selected' : ''}" data-emoji="${e}">${e}</button>`
  ).join('');
  
  grid.querySelectorAll('.emoji-btn').forEach(btn => {
    btn.onclick = () => {
      state.selectedEmoji = btn.dataset.emoji;
      renderEmojiGrid();
    };
  });
}
function savePlace() {
  const label = document.getElementById('place-label').value.trim();
  const address = document.getElementById('place-address').value.trim();
  if (!label || !address) { showToast(i18n.toastFillNameAddr); return; }
  state.savedPlaces.push({ icon: state.selectedEmoji, label, address });
  renderSavedPlaces();
  closeAddPlaceModal();
  showToast(i18n.toastPlaceAdded);
  
  if (state.user && auth.currentUser) {
    updateDoc(doc(db, 'users', auth.currentUser.uid), { savedPlaces: state.savedPlaces }).catch(console.error);
  }
}

// ═══════════════════════════════════════
// SEARCH + AUTOCOMPLETE
// ═══════════════════════════════════════
let _destTimer = null;

function onSearchInput(val) {
  const clearBtn = document.getElementById('clear-btn');
  const confirmBtn = document.getElementById('search-confirm-btn');
  if (clearBtn) clearBtn.style.display = val ? 'flex' : 'none';
  if (confirmBtn) confirmBtn.style.display = val.trim() ? 'block' : 'none';

  clearTimeout(_destTimer);
  if (val.trim().length < 3) { 
    renderSearch(val); 
    return;
  }

  const container = document.getElementById('search-content');
  if (container) container.innerHTML = '<div style="padding:24px;text-align:center;color:var(--text-3);font-size:13px;">🔍 Buscando...</div>';

  _destTimer = setTimeout(() => searchNominatim(val), 500);
}

function onOriginInput(val) {
  state.origin = val;
}

async function searchNominatim(query) {
  try {
    const res = await fetch(
      `https://nominatim.openstreetmap.org/search?` +
      `q=${encodeURIComponent(query)}&` +
      `format=json&` +
      `limit=6&` +
      `addressdetails=1&` +
      `accept-language=${currentLang}`
    );
    const data = await res.json();
    renderNominatimResults(data, query);
  } catch {
    renderSearch(query);
  }
}

function renderNominatimResults(results, query) {
  const container = document.getElementById('search-content');
  if (!container) return;
  const q = query.toLowerCase().trim();

  const pinSvg = '<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>';

  let apiItems = '';
  if (results && results.length > 0) {
    apiItems = results.map(r => {
      const name = r.display_name.split(',')[0];
      const fullAddr = getFullAddressFromResult(r);
      return `<button class="dest-item" style="width:100%;display:flex;align-items:center;gap:14px;padding:13px 20px;background:none;border:none;cursor:pointer;text-align:left;" onclick="selectDest('${fullAddr.replace(/'/g, "\\'")}')">
        <div class="dest-icon" style="width:40px;height:40px;border-radius:12px;background:var(--bg-2);display:flex;align-items:center;justify-content:center;color:var(--yellow);">${pinSvg}</div>
        <div class="dest-info" style="flex:1;">
          <div class="dest-name" style="font-size:15px;font-weight:500;color:var(--text-1);">${escapeHtml(name)}</div>
          <div class="dest-addr" style="font-size:12px;color:var(--text-3);">${escapeHtml(fullAddr)}</div>
        </div>
      </button>`;
    }).join('');
  }

  const filtered = popularDests.filter(d => d.name.toLowerCase().includes(q) || d.address.toLowerCase().includes(q));
  const popularItems = filtered.map(d => destItem(d)).join('');

  if (!apiItems && !popularItems) {
    container.innerHTML = `<div style="padding:40px 20px;text-align:center;color:var(--text-3)">
      <div style="font-size:36px;margin-bottom:12px">🔍</div>
      <div style="font-size:15px;color:var(--text-2);margin-bottom:4px">${i18n.noResults}</div>
      <div style="font-size:12px">${i18n.noResultsSub}</div>
    </div>`;
    return;
  }

  let html = '';
  if (apiItems) {
    html += `<div class="search-section">
      <div class="search-section-label" style="font-size:11px;font-weight:700;color:var(--text-3);padding:0 20px 8px;">Resultados</div>
      ${apiItems}
    </div>`;
  }
  if (popularItems) {
    html += `<div class="search-section" style="margin-top:8px;border-top:1px solid var(--border);padding-top:16px">
      <div class="search-section-label" style="font-size:11px;font-weight:700;color:var(--text-3);padding:0 20px 8px;">${i18n.popularDests}</div>
      ${popularItems}
    </div>`;
  }
  container.innerHTML = html;
}

function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

function destItem(d) {
  const pinSvg = '<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>';
  return `<button class="dest-item" style="width:100%;display:flex;align-items:center;gap:14px;padding:13px 20px;background:none;border:none;cursor:pointer;text-align:left;" onclick="selectDest('${d.address.replace(/'/g, "\\'")}')">
    <div class="dest-icon" style="width:40px;height:40px;border-radius:12px;background:var(--bg-2);display:flex;align-items:center;justify-content:center;color:var(--yellow);">${pinSvg}</div>
    <div class="dest-info" style="flex:1;"><div class="dest-name" style="font-size:15px;font-weight:500;color:var(--text-1);">${d.name}</div><div class="dest-addr" style="font-size:12px;color:var(--text-3);">${d.address}</div></div>
  </button>`;
}

function clearSearch() {
  const sf = document.getElementById('search-field');
  if (sf) { 
    sf.value = ''; 
    onSearchInput(''); 
    sf.focus(); 
  }
}

function confirmSearch() {
  const q = document.getElementById('search-field').value.trim();
  if (!q) { showToast(i18n.toastEnterDest); return; }
  state.origin = document.getElementById('origin-field')?.value || '';
  navigate('trip', q);
}

function renderSearch(query) {
  const container = document.getElementById('search-content');
  if (!container) return;
  const q = query.toLowerCase().trim();

  const historySection = fictionalHistory.slice(0, 4).map(t =>
    `<button class="history-item" style="width:100%;display:flex;align-items:center;gap:14px;padding:13px 20px;background:none;border:none;cursor:pointer;text-align:left;" onclick="selectDest('${t.destination.replace(/'/g, "\\'")}')">
      <div class="history-icon" style="width:40px;height:40px;border-radius:12px;background:var(--bg-2);display:flex;align-items:center;justify-content:center;font-size:18px;">${t.icon || '🕓'}</div>
      <div class="dest-info" style="flex:1;"><div class="dest-name" style="font-size:15px;font-weight:500;color:var(--text-1);">${t.destination}</div><div class="dest-addr" style="font-size:12px;color:var(--text-3);">${t.origin}</div></div>
    </button>`
  ).join('');

  if (q) {
    const filtered = popularDests.filter(d => d.name.toLowerCase().includes(q) || d.address.toLowerCase().includes(q));
    if (filtered.length) {
      container.innerHTML = '<div class="search-section"><div class="search-section-label" style="font-size:11px;font-weight:700;color:var(--text-3);padding:0 20px 8px;">' + i18n.popularDests + '</div>' + filtered.map(d => destItem(d)).join('') + '</div>';
    } else {
      container.innerHTML = '<div style="padding:40px 20px;text-align:center;color:var(--text-3)"><div style="font-size:36px;margin-bottom:12px">🔍</div><div style="font-size:15px;color:var(--text-2);margin-bottom:4px">' + i18n.noResults + '</div><div style="font-size:12px">' + i18n.noResultsSub + '</div></div>';
    }
  } else {
    container.innerHTML =
      '<div class="search-section"><div class="search-section-label" style="font-size:11px;font-weight:700;color:var(--text-3);padding:0 20px 8px;">' + i18n.recentHistory + '</div>' + historySection + '</div>' +
      '<div class="search-section" style="margin-top:8px;border-top:1px solid var(--border);padding-top:16px"><div class="search-section-label" style="font-size:11px;font-weight:700;color:var(--text-3);padding:0 20px 8px;">' + i18n.popularDests + '</div>' + popularDests.map(d => destItem(d)).join('') + '</div>';
  }
}

function selectDest(addr) {
  state.origin = document.getElementById('origin-field')?.value || '';
  navigate('trip', addr);
}

// ═══════════════════════════════════════
// TRIP
// ═══════════════════════════════════════
function renderTrip() {
  const destPill = document.getElementById('map-dest-pill');
  if (destPill) destPill.textContent = state.destination || 'Endereço';
  setText('trip-origin-text', state.origin || i18n.myLocation);
  setText('trip-dest-text', state.destination || 'Endereço');
  renderVehicleList();
  state.confirming = false;
  const btn = document.getElementById('confirm-btn');
  if (btn) btn.disabled = false;
  setText('confirm-btn-text', i18n.confirmTrip);
  const note = document.getElementById('confirm-note');
  if (note) note.style.display = 'none';
}

function renderVehicleList() {
  const vehicleList = document.getElementById('vehicle-list');
  if (!vehicleList) return;
  vehicleList.innerHTML = vehicles.map(v =>
    `<button class="vehicle-card ${v.id === state.selectedVehicle ? 'selected' : ''}" data-vehicle="${v.id}" style="width:100%;display:flex;align-items:center;gap:14px;padding:16px;background:var(--bg-2);border:2px solid ${v.id === state.selectedVehicle ? 'var(--yellow)' : 'transparent'};border-radius:16px;margin-bottom:10px;cursor:pointer;text-align:left;">
      <div class="vehicle-emoji" style="font-size:36px;">${v.icon}</div>
      <div class="vehicle-info" style="flex:1;">
        <div class="vehicle-name-row" style="display:flex;align-items:center;gap:8px;margin-bottom:3px;">
          <span class="vehicle-name" style="font-weight:600;font-size:15px;color:var(--text-1);">${v.name}</span>
          <span class="vehicle-eta" style="font-size:11px;padding:2px 8px;background:var(--bg-4);border-radius:20px;">${v.eta}</span>
        </div>
        <div class="vehicle-desc" style="font-size:12px;color:var(--text-3);">${v.desc}</div>
        <div class="vehicle-cap" style="font-size:11px;color:var(--text-3);margin-top:2px;">${v.cap}</div>
      </div>
      <div class="vehicle-price" style="font-size:17px;font-weight:700;color:var(--text-1);">${v.price}</div>
    </button>`
  ).join('');
  
  document.querySelectorAll('.vehicle-card').forEach(card => {
    card.onclick = () => {
      const id = card.dataset.vehicle;
      if (id) {
        state.selectedVehicle = id;
        renderVehicleList();
      }
    };
  });
}

async function confirmTrip() {
  if (state.confirming) return;
  state.confirming = true;
  const btn = document.getElementById('confirm-btn');
  const btnText = document.getElementById('confirm-btn-text');
  const note = document.getElementById('confirm-note');
  
  if (btn) btn.disabled = true;
  if (btnText) btnText.innerHTML = '<div class="spinner" style="width:18px;height:18px;border:2.5px solid rgba(0,0,0,0.3);border-top-color:#000;border-radius:50%;animation:spin 0.7s linear infinite;display:inline-block;"></div> Procurando...';
  if (note) { note.style.display = 'block'; note.textContent = i18n.lookingDriver; }

  setTimeout(async () => {
    const selectedVehicle = vehicles.find(v => v.id === state.selectedVehicle);
    const newTrip = {
      destination: state.destination,
      origin: state.origin || i18n.myLocation,
      vehicle: selectedVehicle.name,
      price: selectedVehicle.price,
      date: new Date().toLocaleString('pt-BR'),
      icon: selectedVehicle.icon || '🚗'
    };
    state.tripsHistory.unshift(newTrip);
    state.user.trips = (state.user.trips || 0) + 1;
    setText('stat-trips', state.user.trips);
    
    try {
      if (auth.currentUser) {
        await updateDoc(doc(db, 'users', auth.currentUser.uid), { 
          trips: state.user.trips, 
          tripsHistory: state.tripsHistory 
        });
      }
    } catch (err) { console.error('Erro ao salvar histórico:', err); }
    
    if (btnText) btnText.textContent = i18n.tripConfirmed;
    showToast(i18n.driverWay);
    setTimeout(() => { 
      navigate('home'); 
      state.confirming = false; 
    }, 2000);
  }, 2000);
}

// ═══════════════════════════════════════
// TRIP ROUTE EDIT MODAL
// ═══════════════════════════════════════
let tripEditTarget = 'origin';

function openTripEditModal(target) {
  tripEditTarget = target;
  const modal = document.getElementById('trip-edit-modal');
  const title = document.getElementById('trip-edit-modal-title');
  const label = document.getElementById('trip-edit-field-label');
  const input = document.getElementById('trip-edit-input');
  const locationBtn = document.getElementById('trip-edit-location-btn');

  if (target === 'origin') {
    title.textContent = currentLang === 'en' ? 'Edit origin' : currentLang === 'es' ? 'Editar origen' : 'Editar origem';
    label.textContent = i18n.tripOriginLabel;
    input.placeholder = i18n.originPlaceholder;
    input.value = state.origin || '';
    if (locationBtn) locationBtn.style.display = 'flex';
  } else {
    title.textContent = currentLang === 'en' ? 'Edit destination' : currentLang === 'es' ? 'Editar destino' : 'Editar destino';
    label.textContent = i18n.tripDestLabel;
    input.placeholder = i18n.destPlaceholder;
    input.value = state.destination || '';
    if (locationBtn) locationBtn.style.display = 'none';
  }

  renderTripEditSuggestions('');
  if (modal) modal.classList.add('open');
  setTimeout(() => input.focus(), 100);
  input.oninput = () => renderTripEditSuggestions(input.value);
}

function closeTripEditModal() {
  const modal = document.getElementById('trip-edit-modal');
  if (modal) modal.classList.remove('open');
  const input = document.getElementById('trip-edit-input');
  if (input) input.oninput = null;
}

function confirmTripEdit() {
  const input = document.getElementById('trip-edit-input');
  const val = input ? input.value.trim() : '';
  if (!val) { 
    showToast(tripEditTarget === 'origin' ? i18n.originPlaceholder : i18n.toastEnterDest); 
    return; 
  }

  if (tripEditTarget === 'origin') {
    state.origin = val;
    setText('trip-origin-text', val);
  } else {
    state.destination = val;
    setText('trip-dest-text', val);
    const pill = document.getElementById('map-dest-pill');
    if (pill) pill.textContent = val;
  }
  closeTripEditModal();
}

function renderTripEditSuggestions(query) {
  const container = document.getElementById('trip-edit-suggestions');
  if (!container) return;
  const q = query.toLowerCase().trim();

  let items = [];

  if (tripEditTarget === 'origin') {
    const savedItems = (state.savedPlaces || []).slice(0, 3).map(p => ({ icon: p.icon, name: p.label, address: p.address }));
    const allItems = [...savedItems, ...popularDests.map(d => ({ icon: '📍', name: d.name, address: d.address }))];
    items = q ? allItems.filter(i => i.name.toLowerCase().includes(q) || i.address.toLowerCase().includes(q)) : savedItems;
  } else {
    const allItems = popularDests.map(d => ({ icon: '📍', name: d.name, address: d.address }));
    const savedItems = (state.savedPlaces || []).map(p => ({ icon: p.icon, name: p.label, address: p.address }));
    const combined = [...savedItems, ...allItems];
    items = q ? combined.filter(i => i.name.toLowerCase().includes(q) || i.address.toLowerCase().includes(q)) : combined.slice(0, 5);
  }

  if (!items.length) { container.innerHTML = ''; return; }

  container.innerHTML = items.slice(0, 5).map(item =>
    `<div class="trip-edit-suggestion" style="display:flex;align-items:center;gap:10px;padding:10px 4px;border-bottom:1px solid var(--border);cursor:pointer;" onclick="selectTripEditSuggestion('${item.address.replace(/'/g, "\\'")}')">
      <div class="trip-edit-suggestion-icon" style="font-size:16px;width:28px;">${item.icon}</div>
      <div><div class="trip-edit-suggestion-name" style="font-size:13px;color:var(--text-1);font-weight:500;">${escapeHtml(item.name)}</div><div class="trip-edit-suggestion-addr" style="font-size:11px;color:var(--text-3);">${escapeHtml(item.address)}</div></div>
    </div>`
  ).join('');
}

function selectTripEditSuggestion(address) {
  const input = document.getElementById('trip-edit-input');
  if (input) { 
    input.value = address; 
    renderTripEditSuggestions(address); 
  }
}

// ═══════════════════════════════════════
// PWA
// ═══════════════════════════════════════
let deferredPrompt;
window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault();
  deferredPrompt = e;
  const banner = document.getElementById('pwa-install-banner');
  if (banner) banner.classList.add('show');
});

function dismissInstall() { 
  document.getElementById('pwa-install-banner')?.classList.remove('show'); 
}

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => { 
    navigator.serviceWorker.register('sw.js').catch(() => {}); 
  });
}

// ═══════════════════════════════════════
// EVENT LISTENERS
// ═══════════════════════════════════════
function setupEventListeners() {
  // Login buttons
  const loginBtn = document.getElementById('login-btn');
  if (loginBtn) loginBtn.onclick = () => state.isSignup ? handleSignup() : handleLogin();
  
  const tabLogin = document.getElementById('tab-login');
  const tabSignup = document.getElementById('tab-signup');
  if (tabLogin) tabLogin.onclick = () => switchTab('login');
  if (tabSignup) tabSignup.onclick = () => switchTab('signup');
  
  const forgotLink = document.getElementById('forgot-link');
  if (forgotLink) forgotLink.onclick = (e) => { e.preventDefault(); openForgotModal(); };
  
  const passwordToggle = document.querySelector('.password-toggle');
  if (passwordToggle) passwordToggle.onclick = togglePassword;
  
  // Navigation
  document.querySelectorAll('.nav-btn').forEach(btn => {
    btn.onclick = () => {
      const nav = btn.dataset.nav;
      if (nav) navigate(nav);
    };
  });
  
  document.querySelectorAll('[data-back]').forEach(btn => {
    btn.onclick = () => {
      const back = btn.dataset.back;
      if (back) navigate(back);
    };
  });
  
  // Search
  const searchBar = document.querySelector('.search-bar-btn');
  if (searchBar) searchBar.onclick = () => navigate('search');
  
  const searchField = document.getElementById('search-field');
  if (searchField) searchField.oninput = (e) => onSearchInput(e.target.value);
  
  const clearBtn = document.getElementById('clear-btn');
  if (clearBtn) clearBtn.onclick = clearSearch;
  
  const confirmSearchBtn = document.getElementById('search-confirm-btn');
  if (confirmSearchBtn) confirmSearchBtn.onclick = confirmSearch;
  
  const useMyLocationBtn = document.getElementById('use-my-location');
  if (useMyLocationBtn) useMyLocationBtn.onclick = useMyLocation;
  
  // Add place
  const addPlaceBtn = document.querySelector('.add-place-btn');
  if (addPlaceBtn) addPlaceBtn.onclick = openAddPlaceModal;
  
  const avatarBtn = document.getElementById('avatar-btn-home');
  if (avatarBtn) avatarBtn.onclick = () => navigate('profile');
  
  // Profile menu items
  document.querySelectorAll('.menu-item[data-modal]').forEach(item => {
    item.onclick = () => {
      const modal = item.dataset.modal;
      if (modal === 'edit-profile') openEditProfileModal();
      else if (modal === 'payment') openPaymentModal();
      else if (modal === 'security') openSecurityModal();
      else if (modal === 'trips') openTripsModal();
      else if (modal === 'notifications') openNotificationsModal();
      else if (modal === 'settings') openSettingsModal();
    };
  });
  
  const editProfileBtn = document.querySelector('.edit-profile-btn');
  if (editProfileBtn) editProfileBtn.onclick = openEditProfileModal;
  
  const avatarRing = document.querySelector('.avatar-ring');
  if (avatarRing) avatarRing.onclick = () => document.getElementById('photo-upload-input')?.click();
  
  const photoUpload = document.getElementById('photo-upload-input');
  if (photoUpload) photoUpload.onchange = handlePhotoUpload;
  
  const logoutBtn = document.getElementById('logout-btn');
  if (logoutBtn) logoutBtn.onclick = handleLogout;
  
  // Modal close buttons (X)
  document.querySelectorAll('.modal-close').forEach(btn => {
    btn.onclick = () => {
      const modal = btn.closest('.modal-overlay');
      if (modal) modal.classList.remove('open');
    };
  });

  // Add place modal
  const addPlaceSaveBtn = document.getElementById('add-place-save-btn');
  if (addPlaceSaveBtn) addPlaceSaveBtn.onclick = savePlace;
  const addPlaceCancelBtn = document.getElementById('add-place-cancel-btn');
  if (addPlaceCancelBtn) addPlaceCancelBtn.onclick = closeAddPlaceModal;

  // Edit profile modal
  const editProfileSaveBtn = document.getElementById('edit-profile-save-btn');
  if (editProfileSaveBtn) editProfileSaveBtn.onclick = saveEditProfile;
  const editProfileCancelBtn = document.getElementById('edit-profile-cancel-btn');
  if (editProfileCancelBtn) editProfileCancelBtn.onclick = closeEditProfileModal;

  // Security modal
  const securitySaveBtn = document.getElementById('security-save-btn');
  if (securitySaveBtn) securitySaveBtn.onclick = saveNewPassword;
  const securityCancelBtn = document.getElementById('security-cancel-btn');
  if (securityCancelBtn) securityCancelBtn.onclick = closeSecurityModal;

  // Forgot modal cancel
  const forgotCancelBtn = document.getElementById('forgot-cancel-btn');
  if (forgotCancelBtn) forgotCancelBtn.onclick = closeForgotModal;
  
  // Modal overlays
  document.querySelectorAll('.modal-overlay').forEach(modal => {
    modal.onclick = (e) => {
      if (e.target === modal) modal.classList.remove('open');
    };
  });
  
  // Settings modal
  const darkToggle = document.getElementById('setting-dark');
  if (darkToggle) darkToggle.onchange = (e) => toggleDarkMode(e.target.checked);
  
  document.querySelectorAll('.lang-btn').forEach(btn => {
    btn.onclick = () => setLanguage(btn.dataset.lang);
  });
  
  const deleteAccountBtn = document.getElementById('delete-account-btn');
  if (deleteAccountBtn) deleteAccountBtn.onclick = () => {
    if (confirm(i18n.deleteConfirm)) showToast(i18n.deleteSupport);
  };
  
  // Notifications modal
  const notifPromo = document.getElementById('notif-promo');
  const notifTrip = document.getElementById('notif-trip');
  const notifEmail = document.getElementById('notif-email');
  if (notifPromo) notifPromo.onchange = saveNotifSettings;
  if (notifTrip) notifTrip.onchange = saveNotifSettings;
  if (notifEmail) notifEmail.onchange = saveNotifSettings;
  
  // Forgot modal
  const forgotSendBtn = document.getElementById('forgot-send-btn') || document.querySelector('#forgot-modal .btn-save');
  if (forgotSendBtn) forgotSendBtn.onclick = sendPasswordReset;
  
  // Trip route edit
  document.querySelectorAll('.trip-route-field-wrap, .trip-route-edit-btn').forEach(el => {
    el.onclick = (e) => {
      e.stopPropagation();
      const target = el.dataset.edit || 'origin';
      openTripEditModal(target);
    };
  });
  
  const tripEditLocationBtn = document.getElementById('trip-edit-location-btn');
  if (tripEditLocationBtn) tripEditLocationBtn.onclick = useTripEditLocation;
  
  const tripEditConfirmBtn = document.getElementById('trip-edit-confirm-btn') || document.querySelector('#trip-edit-modal .btn-save');
  if (tripEditConfirmBtn) tripEditConfirmBtn.onclick = confirmTripEdit;
  
  const tripEditCancelBtn = document.getElementById('trip-edit-cancel-btn') || document.querySelector('#trip-edit-modal .btn-cancel');
  if (tripEditCancelBtn) tripEditCancelBtn.onclick = closeTripEditModal;
  
  // Confirm trip button
  const confirmTripBtn = document.getElementById('confirm-btn');
  if (confirmTripBtn) confirmTripBtn.onclick = confirmTrip;
  
  // Payment system
  const addPaymentBtn = document.getElementById('add-payment-btn');
  if (addPaymentBtn) addPaymentBtn.onclick = openAddPaymentModal;
  
  const paymentType = document.getElementById('payment-type');
  if (paymentType) paymentType.onchange = (e) => togglePaymentFields(e.target.value);
  
  const savePaymentBtn = document.getElementById('save-payment-btn');
  if (savePaymentBtn) savePaymentBtn.onclick = savePaymentMethod;
  
  const addPaymentModalClose = document.getElementById('add-payment-cancel-btn') || document.querySelector('#add-payment-modal .modal-close, #add-payment-modal .btn-cancel');
  if (addPaymentModalClose) addPaymentModalClose.onclick = closeAddPaymentModal;
  
  // PWA install
  const installBtn = document.getElementById('install-btn');
  if (installBtn) {
    installBtn.onclick = async () => {
      if (deferredPrompt) {
        deferredPrompt.prompt();
        await deferredPrompt.userChoice;
        deferredPrompt = null;
        dismissInstall();
      }
    };
  }
  
  const dismissInstallBtn = document.getElementById('dismiss-install');
  if (dismissInstallBtn) dismissInstallBtn.onclick = dismissInstall;
  
  // Google/Facebook login (placeholder)
  const googleBtn = document.getElementById('google-login-btn');
  if (googleBtn) googleBtn.onclick = () => showToast('Google login em breve');
  
  const facebookBtn = document.getElementById('facebook-login-btn');
  if (facebookBtn) facebookBtn.onclick = () => showToast('Facebook login em breve');
}

// ═══════════════════════════════════════
// LOAD SAVED DATA
// ═══════════════════════════════════════
function loadSavedData() {
  const savedPayments = localStorage.getItem('paymentMethods');
  if (savedPayments) {
    state.paymentMethods = JSON.parse(savedPayments);
  } else {
    state.paymentMethods = [];
  }
  
  const notifPrefs = localStorage.getItem('notifPrefs');
  if (notifPrefs) {
    const prefs = JSON.parse(notifPrefs);
    const promoCheck = document.getElementById('notif-promo');
    const tripCheck = document.getElementById('notif-trip');
    const emailCheck = document.getElementById('notif-email');
    if (promoCheck) promoCheck.checked = prefs.promo;
    if (tripCheck) tripCheck.checked = prefs.trip;
    if (emailCheck) emailCheck.checked = prefs.email;
  }
}

// ═══════════════════════════════════════
// AUTH STATE LISTENER
// ═══════════════════════════════════════
auth.onAuthStateChanged(async (user) => {
  if (user) {
    const userDoc = await getDoc(doc(db, 'users', user.uid));
    const userData = userDoc.data();
    if (userData) {
      state.user = {
        uid: user.uid,
        name: userData.name,
        email: user.email,
        phone: userData.phone || '',
        photoURL: userData.photoURL || '',
        trips: userData.trips || 0
      };
      state.tripsHistory = userData.tripsHistory || [];
      state.savedPlaces = userData.savedPlaces || [];
      loadUserPhoto();
      renderSavedPlaces();
    }
    if (state.currentScreen === 'login') {
      navigate('home');
    }
  } else {
    state.user = null;
    if (state.currentScreen !== 'login') {
      navigate('login');
    }
  }
});

// ═══════════════════════════════════════
// INIT
// ═══════════════════════════════════════
initTheme();
renderEmojiGrid();
applyTranslations();
loadSavedData();
setupEventListeners();

// Expor funções globais necessárias
window.selectDest = selectDest;
window.selectTripEditSuggestion = selectTripEditSuggestion;
window.openTripEditModal = openTripEditModal;
window.closeTripEditModal = closeTripEditModal;
window.confirmTripEdit = confirmTripEdit;
window.useTripEditLocation = useTripEditLocation;
window.onSearchInput = onSearchInput;
window.onOriginInput = onOriginInput;
window.clearSearch = clearSearch;
window.confirmSearch = confirmSearch;