import React from 'react';
import { QRType, QRData, QRCodeSettings } from '../types';

interface Props {
  type: QRType;
  data: QRData;
  setData: React.Dispatch<React.SetStateAction<QRData>>;
  settings: QRCodeSettings;
  setSettings: React.Dispatch<React.SetStateAction<QRCodeSettings>>;
}

const InputLabel: React.FC<{ label: string }> = ({ label }) => (
  <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-2 ml-1">{label}</label>
);

const StyledInput: React.FC<React.InputHTMLAttributes<HTMLInputElement>> = (props) => (
  <input 
    {...props} 
    className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3.5 text-base text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500 transition-all" 
  />
);

const StyledTextArea: React.FC<React.TextareaHTMLAttributes<HTMLTextAreaElement>> = (props) => (
  <textarea 
    {...props} 
    className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3.5 text-base text-slate-900 dark:text-slate-100 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500 transition-all resize-none" 
  />
);

const ColorInput: React.FC<{ label: string, value: string, onChange: (val: string) => void }> = ({ label, value, onChange }) => (
  <div className="flex-1">
    <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 mb-2">{label}</label>
    <div className="flex items-center gap-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl p-2">
        <input 
            type="color" 
            value={value} 
            onChange={(e) => onChange(e.target.value)}
            className="w-10 h-10 rounded-lg cursor-pointer bg-transparent border-none p-0"
        />
        <span className="text-xs font-mono text-slate-600 dark:text-slate-400">{value}</span>
    </div>
  </div>
);

const QRControls: React.FC<Props> = ({ type, data, setData, settings, setSettings }) => {
  
  const handleChange = (field: keyof QRData, value: string) => {
    setData(prev => ({ ...prev, [field]: value }));
  };

  const isSocialUserType = [
    QRType.INSTAGRAM, 
    QRType.FACEBOOK, 
    QRType.TIKTOK, 
    QRType.TWITTER,
    QRType.YOUTUBE
  ].includes(type);

  return (
    <div className="space-y-8">
      
      {/* Dynamic Fields */}
      <div className="space-y-5 animate-in fade-in slide-in-from-bottom-2 duration-300">
        
        {type === QRType.URL && (
          <div>
            <InputLabel label="Website URL" />
            <StyledInput 
              type="url" 
              placeholder="https://seu-site.com" 
              value={data.url}
              onChange={(e) => handleChange('url', e.target.value)}
            />
          </div>
        )}

        {isSocialUserType && (
          <div>
            <InputLabel label={`Usuário (@${type.toLowerCase()})`} />
            <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-bold">@</span>
                <StyledInput 
                type="text" 
                placeholder="seu.usuario" 
                value={data.socialUsername}
                onChange={(e) => handleChange('socialUsername', e.target.value)}
                style={{ paddingLeft: '2.5rem' }}
                />
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-500 mt-2 ml-1">
                Digite apenas o nome de usuário (sem link).
            </p>
          </div>
        )}

        {type === QRType.WHATSAPP && (
            <div className="space-y-5">
                <div>
                    <InputLabel label="WhatsApp (DDD + Número)" />
                    <div className="relative">
                        <div className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none">
                            <span className="text-slate-500 dark:text-slate-400 font-bold pr-2 border-r border-slate-300 dark:border-slate-600">+55</span>
                        </div>
                        <StyledInput 
                            type="tel" 
                            placeholder="11 99999-9999" 
                            value={data.whatsappPhone}
                            onChange={(e) => handleChange('whatsappPhone', e.target.value)}
                            style={{ paddingLeft: '4rem' }}
                        />
                    </div>
                </div>
                <div>
                    <InputLabel label="Mensagem Inicial (Opcional)" />
                    <StyledTextArea 
                        rows={3}
                        placeholder="Olá, gostaria de mais informações..."
                        value={data.whatsappMessage}
                        onChange={(e) => handleChange('whatsappMessage', e.target.value)}
                    />
                </div>
            </div>
        )}

        {type === QRType.TEXT && (
          <div>
            <InputLabel label="Texto ou Frase" />
            <StyledTextArea 
              rows={4}
              placeholder="Digite seu texto aqui..."
              value={data.text}
              onChange={(e) => handleChange('text', e.target.value)}
            />
          </div>
        )}

        {type === QRType.WIFI && (
          <div className="space-y-5">
            <div>
              <InputLabel label="Nome da Rede (SSID)" />
              <StyledInput 
                type="text" 
                placeholder="MinhaWiFi" 
                value={data.ssid}
                onChange={(e) => handleChange('ssid', e.target.value)}
              />
            </div>
            <div>
              <InputLabel label="Senha" />
              <StyledInput 
                type="text" 
                placeholder="senha123" 
                value={data.password}
                onChange={(e) => handleChange('password', e.target.value)}
              />
            </div>
            <div>
              <InputLabel label="Segurança" />
              <select 
                className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-4 py-3.5 text-base text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-emerald-500/50"
                value={data.encryption}
                onChange={(e) => handleChange('encryption', e.target.value as any)}
              >
                <option value="WPA">WPA/WPA2</option>
                <option value="WEP">WEP</option>
                <option value="nopass">Sem Senha</option>
              </select>
            </div>
          </div>
        )}

        {type === QRType.EMAIL && (
          <div className="space-y-5">
             <div>
              <InputLabel label="E-mail de Destino" />
              <StyledInput 
                type="email" 
                placeholder="contato@empresa.com" 
                value={data.email}
                onChange={(e) => handleChange('email', e.target.value)}
              />
            </div>
            <div>
              <InputLabel label="Assunto" />
              <StyledInput 
                type="text" 
                placeholder="Dúvida sobre o produto" 
                value={data.subject}
                onChange={(e) => handleChange('subject', e.target.value)}
              />
            </div>
            <div>
              <InputLabel label="Mensagem" />
              <StyledTextArea 
                rows={4}
                placeholder="Olá, gostaria de saber mais sobre..."
                value={data.body}
                onChange={(e) => handleChange('body', e.target.value)}
              />
            </div>
          </div>
        )}
      </div>

      <div className="border-t border-slate-200 dark:border-slate-700 my-6"></div>

      {/* Style Controls */}
      <div>
        <h3 className="text-sm font-bold text-slate-800 dark:text-slate-300 mb-4">Personalização</h3>
        
        {/* Logo Toggle */}
        <div className="flex items-center justify-between mb-6 p-3 bg-slate-50 dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-700">
             <span className="text-sm font-medium text-slate-600 dark:text-slate-400">Incluir Ícone no Centro</span>
             <div 
                className={`w-12 h-7 rounded-full p-1 cursor-pointer transition-colors duration-300 ${settings.includeImage ? 'bg-emerald-500' : 'bg-slate-300 dark:bg-slate-700'}`}
                onClick={() => setSettings(s => ({...s, includeImage: !s.includeImage}))}
              >
                  <div className={`w-5 h-5 rounded-full bg-white shadow-sm transform transition-transform duration-300 ${settings.includeImage ? 'translate-x-5' : 'translate-x-0'}`} />
              </div>
        </div>

        <div className="grid grid-cols-2 gap-4 mb-6">
            <ColorInput label="Cor do QR" value={settings.fgColor} onChange={(v) => setSettings(s => ({...s, fgColor: v}))} />
            <ColorInput label="Fundo" value={settings.bgColor} onChange={(v) => setSettings(s => ({...s, bgColor: v}))} />
        </div>
        
        <div className="grid grid-cols-2 gap-4">
           <div>
              <InputLabel label="Correção de Erro" />
               <select 
                className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl px-2 py-3 text-sm text-slate-900 dark:text-slate-100 outline-none focus:border-emerald-500"
                value={settings.level}
                onChange={(e) => setSettings(prev => ({ ...prev, level: e.target.value as any }))}
              >
                <option value="L">Baixa (L)</option>
                <option value="M">Média (M)</option>
                <option value="Q">Alta (Q)</option>
                <option value="H">Máxima (H)</option>
              </select>
           </div>
           <div>
               <InputLabel label="Tamanho" />
               <input 
                  type="range" 
                  min="200" 
                  max="1024" 
                  step="32"
                  value={settings.size}
                  onChange={(e) => setSettings(prev => ({ ...prev, size: parseInt(e.target.value) }))}
                  className="w-full h-2 bg-slate-200 dark:bg-slate-700 rounded-lg appearance-none cursor-pointer mt-4 accent-emerald-500"
               />
           </div>
        </div>
      </div>

    </div>
  );
};

export default QRControls;