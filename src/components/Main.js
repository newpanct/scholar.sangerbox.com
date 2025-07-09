import { Card, Typography } from 'antd';
import { useTranslation } from 'react-i18next';

const Main = () => {
    const { t } = useTranslation();
    return (
        <main className="app-main">
            <div className='ant-typography'>
                {t('home')}
            </div>
        </main>
    );
};

export default Main;
    