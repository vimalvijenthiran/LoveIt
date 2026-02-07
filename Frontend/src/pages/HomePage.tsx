
import Hero from '../components/home/Hero';
import Categories from '../components/home/Categories';
import WhyChoose from '../components/home/WhyChoose';
import Newsletter from '../components/home/Newsletter';
import Layout from '../components/layout/Layout';

const HomePage = () => {
    return (
        <Layout>
            <div className="flex flex-col">
                <Hero />
                <Categories />
                <WhyChoose />
                <Newsletter />
            </div>
        </Layout>
    );
};

export default HomePage;
