import DataImage from "./data";
import { listTools, listProject } from "./data";

function App({ theme }) {
  return (
    <>
      <div className="hero grid md:grid-cols-2 items-center pt-10 xl:gap-0 gap-6 grid-cols-1 mx-8">
        <div className="animate__animated animate__fadeInUp animate__delay-2s">
          <div
            className={`flex items-center gap-3 mb-6 ${
              theme === "dark" ? "bg-zinc-800" : "bg-gray-200"
            } w-fit p-4 rounded-2xl transition-colors duration-500`}
          >
            <img
              src={DataImage.QuoteImage}
              alt="Quote Image"
              className={`w-13 rounded-md ${
                theme === "dark" ? "" : "bg-gray-300"
              }`}
            />
            <q
              className={`${
                theme === "dark" ? "text-white" : "text-black"
              } transition-colors duration-500`}
            >
              月明り昇る刻 灯る赤提灯 祭囃子の合図 ふわり 蝶が誘い出す
              （ちょいと覗いて見てごらん） 迷い込めば 抜け出せない
              （楽しいことがしたいなら） おいでませ 極楽浄土
              歌えや歌え心のままに アナタの声をさぁ聞かせて 踊れや踊れ 時を忘れ
              今宵 共に あゝ狂い咲き 美しく咲く花も いつか散りゆくもの
              それならこの一夜を もっと 熱く 愛したい
              （ちょいと「いいこと」いたしましょう） これは夢か幻か
              （嘘も真も無い世界） ゆきましょう 極楽浄土 歌えや歌え 心のままに
              乱れる髪、息も気にせず 踊れや踊れ 時を忘れ 今宵 共に あゝ狂い咲き
              （ちょいと「いいこと」いたしましょう） （嘘も真も無い世界）
              ゆきましょう 極楽浄土 歌えや歌え 心のままに
              アナタの声をさぁ聞かせて 踊れや踊れ 時を忘れ 今宵共に あゝ狂い咲き
              今宵アナタと狂い咲き
            </q>
          </div>
          <h1 className="text-5xl/tight font-bold mb-6 transition-colors duration-500">
            Hi, Saya Rizaldi Syaputra
          </h1>
          <p className="text-base/loose mb-6 opacity-50 transition-colors duration-500">
            Saya adalah seorang mahasiswa yang sedang menempuh pendidikan di
            Institut Teknologi Padang, jurusan Teknik Informatika.
          </p>
          <div className="flex items-center sm:gap-4 gap-2">
            <a
              href="#"
              className={`${
                theme === "dark"
                  ? "bg-violet-700 hover:bg-violet-600"
                  : "bg-violet-500 hover:bg-violet-600"
              } p-4 rounded-2xl transition-colors duration-500`}
            >
              Download CV <i className="ri-download-line ri-lg"></i>
            </a>
          </div>
        </div>
        <img
          src={DataImage.HeroImage}
          alt="Hero Image"
          className={`w-[450px] md:ml-auto md:mr-auto animate__animated animate__fadeInUp animate__delay-3s ${
            theme === "dark" ? "" : "bg-gray-300"
          }`}
          loading="lazy"
          style={{
            clipPath: "polygon(0 0, 100% 0, 100% 80%, 50% 100%, 0 80%)",
          }}
        />
      </div>

      {/* About Section */}
      <div className="Tentang mt-32 py-10" id="about">
        <div
          className={`xl:w-2/3 lg:w-3/4 w-full mx-auto p-7 ${
            theme === "dark" ? "bg-zinc-800" : "bg-gray-200"
          } rounded-lg transition-colors duration-500`}
          data-aos="fade-up"
          data-aos-duration="1000"
        >
          <img
            src={DataImage.AboutImage}
            alt="Hero Image"
            className={`w-12 rounded-md mb sm:hidden ${
              theme === "dark" ? "" : "bg-gray-300"
            }`}
          />
          <p className="text-base/loose mb-10 transition-colors duration-500">
            Hi, saya Rizaldi Syaputra, mahasiswa Teknik Informatika di Institut
            Teknologi Padang. Saya memiliki minat yang besar dalam pengembangan
            web dan aplikasi. Saat ini, saya sedang fokus pada pengembangan
            keterampilan saya dalam teknologi web modern seperti React, Laravel,
            dan Tailwind CSS. Saya percaya bahwa teknologi dapat mengubah dunia,
            dan saya ingin menjadi bagian dari perubahan itu. Saya selalu
            bersemangat untuk belajar hal-hal baru dan menghadapi tantangan
            baru. Jika Anda tertarik untuk bekerja sama atau ingin berbagi ide,
            jangan ragu untuk menghubungi saya. Saya selalu terbuka untuk
            peluang baru dan kolaborasi. Terima kasih telah mengunjungi
            portofolio saya. Saya berharap dapat berkontribusi dalam
            project-project menarik di masa depan.
          </p>
          <div className="flex items-center justify-between">
            <img
              src={DataImage.AboutImage}
              alt="Image"
              className={`w-20 rounded-md sm:block hidden ${
                theme === "dark" ? "" : "bg-gray-300"
              }`}
            />
            <div className="flex items-center gap-6">
              <div>
                <p className="transition-colors duration-500">Proyek selesai</p>
                <h1 className="text-2xl mb-1 transition-colors duration-500">
                  ---
                </h1>
              </div>
              <div>
                <p className="transition-colors duration-500">
                  Tahun pengalaman
                </p>
                <h1 className="text-2xl mb-1 transition-colors duration-500">
                  ---
                </h1>
              </div>
            </div>
          </div>
        </div>
        {/* About Section */}

        {/* Tools Section */}
        <div className="tools mt-32 mx-32" id="tools">
          <h1
            className="text-4xl/snug font-bold mb-4 transition-colors duration-500"
            data-aos="fade-up"
            data-aos-duration="1000"
          >
            Tools yang dipakai
          </h1>
          <p
            className="xl:w-2/5 lg:w-2/4 md:w-2/3 sm:w-3/4 w-full text-base/loose opacity-50 transition-colors duration-500"
            data-aos="fade-up"
            data-aos-duration="1000"
            data-aos-delay="300"
          >
            Berikut ini beberapa tools yang saya pakai untuk pembuatan website
          </p>
          <div className="tools-box mt-14 grid lg:grid-cols-4 md:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-4">
            {listTools.map((tool) => (
              <div
                className={`flex items-center gap-2 p-3 border ${
                  theme === "dark"
                    ? "border-zinc-600 hover:bg-zinc-800"
                    : "border-gray-300 hover:bg-gray-200"
                } rounded-md group transition-colors duration-500`}
                key={tool.id}
                data-aos="fade-up"
                data-aos-duration="1000"
                data-aos-delay={tool.dad}
              >
                <img
                  src={tool.gambar}
                  alt="Tools Image"
                  className={`w-14 ${
                    theme === "dark" ? "bg-zinc-800" : "bg-gray-300"
                  } p-1 group-hover:${
                    theme === "dark" ? "bg-zinc-900" : "bg-gray-400"
                  } transition-colors duration-500`}
                />
                <div>
                  <h4 className="font-bold transition-colors duration-500">
                    {tool.nama}
                  </h4>
                  <p className="opacity-50 transition-colors duration-500">
                    {tool.ket}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      {/* Tools Section */}

      {/* Project Section */}
      <div className="project mt-32 py-10 mx-32" id="project">
        <h1
          className="text-center text-4xl font-bold mb-2"
          data-aos="fade-up"
          data-aos-duration="1000"
        >
          Project
        </h1>
        <p
          className="text-base/loose text-center opacity-50"
          data-aos="fade-up"
          data-aos-duration="1000"
          data-aos-delay="300"
        >
          Berikut ini beberapa project yang telah saya kerjakan.
        </p>
        <div className="project-box grid lg:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-4">
          {listProject.map((project) => (
            <div
              key={project.id}
              className={`p-4 ${
                theme === "dark" ? "bg-zinc-800" : "bg-gray-200"
              } rounded-md transition-colors duration-500`}
              data-aos="fade-up"
              data-aos-duration="1000"
              data-aos-delay={project.dad}
            >
              <img
                src={project.gambar}
                alt="Project Image"
                loading="lazy"
                className={`${
                  theme === "dark" ? "" : "bg-gray-300"
                } transition-colors duration-500`}
              />
              <div>
                <h1 className="text-base font-bold my-4 transition-colors duration-500">
                  {project.nama}
                </h1>
                <p className="text-base font-sans mb-4 transition-colors duration-500">
                  {project.desk}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.tools.map((tool, index) => (
                    <p
                      className={`py-1 px-3 border ${
                        theme === "dark"
                          ? "border-zinc-500 bg-zinc-500"
                          : "border-gray-300 bg-gray-300"
                      } rounded-md font-semibold transition-colors duration-500`}
                      key={index}
                    >
                      {tool}
                    </p>
                  ))}
                </div>
                <div className="mt-8 text-center">
                  <a
                    href={project.link}
                    target="_blank"
                    className={`${
                      theme === "dark"
                        ? "bg-violet-700 hover:bg-violet-600"
                        : "bg-violet-500 hover:bg-violet-600"
                    } p-3 rounded-lg block border ${
                      theme === "dark" ? "border-zinc-600" : "border-gray-300"
                    } transition-colors duration-500`}
                  >
                    Lihat website
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* Project Section */}

      {/* Contact Section */}
      <div className="contact mt-32 sm:p-10 p-0" id="contact">
        <h1
          className="text-4xl mb-2 font-bold text-center"
          data-aos="fade-up"
          data-aos-duration="1000"
        >
          Contact
        </h1>
        <p
          className="text-base/loose text-center mb-10 opacity-50"
          data-aos="fade-up"
          data-aos-duration="1000"
          data-aos-delay="300"
        >
          Mari terhubung dengan saya.
        </p>
        <form
          action="https://formsubmit.co/rizaldiind08@gmail.com"
          method="POST"
          className={`${
            theme === "dark" ? "bg-zinc-800" : "bg-gray-200"
          } p-10 sm:w-fit w-full mx-auto rounded-md transition-colors duration-500`}
          autoComplete="off"
          data-aos="fade-up"
          data-aos-duration="1000"
          data-aos-delay="500"
        >
          <div className="flex flex-col gap-6">
            <div className="flex flex-col gap-2">
              <label className="font-semibold">Nama Lengkap</label>
              <input
                type="text"
                name="nama"
                placeholder="Masukkan Nama..."
                className={`border ${
                  theme === "dark" ? "border-zinc-500" : "border-gray-300"
                } p-2 rounded-md transition-colors duration-500`}
                required
              />
            </div>
            <div className="flex flex-col gap-2">
              <label className="font-semibold transition-colors duration-500">
                Email
              </label>
              <input
                type="email"
                name="email"
                placeholder="Masukkan Email..."
                className={`border ${
                  theme === "dark" ? "border-zinc-500" : "border-gray-300"
                } p-2 rounded-md transition-colors duration-500`}
                required
              />
            </div>
            <div className="flex flex-col gap-2">
              <label
                htmlFor="pesan"
                className="font-semibold transition-colors duration-500"
              >
                Pesan
              </label>
              <textarea
                name="pesan"
                id="pesan"
                cols="45"
                rows="7"
                placeholder="Pesan..."
                className={`border ${
                  theme === "dark" ? "border-zinc-500" : "border-gray-300"
                } p-2 rounded-md transition-colors duration-500`}
                required
              ></textarea>
            </div>
            <div className="text-center">
              <button
                type="submit"
                className={`${
                  theme === "dark"
                    ? "bg-violet-700 hover:bg-violet-600"
                    : "bg-violet-500 hover:bg-violet-600"
                } p-3 rounded-lg w-full cursor-pointer border ${
                  theme === "dark" ? "border-zinc-600" : "border-gray-300"
                }`}
              >
                Kirim Pesan
              </button>
            </div>
          </div>
        </form>
      </div>
      {/* Contact Section */}
    </>
  );
}
export default App;
