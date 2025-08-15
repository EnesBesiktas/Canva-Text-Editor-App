import React, { useState } from 'react';
import { addElementAtPoint } from "@canva/design";
type User = {
  name: string;
  username: string;
};
type Form = {
  id: string;
  title: string;
};
type Embed = {
  type: 'embed';
  url: string;
};
export const App = () => {
  const [apiKey, setApiKey] = useState('');
  const [user, setUser] = useState<User | null>(null);
  const [forms, setForms] = useState<Form[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const handleFetchData = async () => {
    if (!apiKey) {
      alert('Lütfen Jotform API anahtarınızı girin.');
      return;
    }
    setIsLoading(true);
    setError(null);
    setUser(null);
    setForms([]);
    try {
      const [userResponse, formsResponse] = await Promise.all([
        fetch(`https://api.jotform.com/user?apiKey=${apiKey}`),
        fetch(`https://api.jotform.com/user/forms?apiKey=${apiKey}`),
      ]);
      const userData = await userResponse.json();
      if (userData.responseCode === 200) {
        setUser(userData.content);
        console.log('Kullanıcı bilgisi:', userData.content);
      } else {
        throw new Error(userData.message || 'Kullanıcı bilgisi alınamadı.');
      }
      const formsData = await formsResponse.json();
      if (formsData.responseCode === 200) {
        setForms(formsData.content);
        console.log('Formlar dizisi:', formsData.content);
      } else {
        throw new Error(formsData.message || 'Formlar alınamadı.');
      }
    } catch (err: any) {
      setError(err.message || 'Bilinmeyen bir hata oluştu.');
    } finally {
      setIsLoading(false);
    }
  };
  const handleEmbedFormToDesign = async (formId: string) => {
    try {
      console.log('Tıklanan formId:', formId);//kontrole etim
      const formUrl = `https://www.jotform.com/${formId}`;
      console.log('Oluşturulan form URL:', formUrl); //kontrol ettim
      const element: Embed = {
        type: 'embed',
        url: formUrl,
      };
      await addElementAtPoint(element);
    } catch (error) {
      console.error("Form eklenirken hata oluştu:", error);
      setError('Tasarımınıza form eklenirken bir hata oluştu.');
    }
  };
  return (
    <div className="container">
      <h2>Jotform Veri Entegrasyonu</h2>
      <div className="inputGroup">
        <input
          type="text"
          placeholder="Jotform API Anahtarınızı girin"
          value={apiKey}
          onChange={(e) => setApiKey(e.target.value)}
          disabled={isLoading}
        />
        <button onClick={handleFetchData} disabled={isLoading}>
          {isLoading ? 'Yükleniyor...' : 'Bilgileri Getir'}
        </button>
      </div>
      {error && <p className="error">Hata: {error}</p>}
      {user && (
        <div>
          <h3>Kullanıcı Bilgileri</h3>
          <p>Ad: {user.name || user.username}</p>
        </div>
      )}
      {forms.length > 0 && (
        <div>
          <h3>Formlarım</h3>
          <ul className="list">
            {forms.map((form) => (
              <li key={form.id} className="listItem">
                <button
                  className="formButton"
                  onClick={() => handleEmbedFormToDesign(form.id)}
                >
                  {form.title}
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};