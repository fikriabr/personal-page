import classNames from 'classnames'
import SectionHeader from '@/components/ui/SectionHeader'

const ContactForm = () => {
  const inputClasses = classNames(
    'w-full border border-gray-400 rounded-lg px-3 py-2 focus:outline-none focus:ring focus:ring-blue-300 dark:text-gray-300'
  )
  const inputLabelStyle = classNames('block text-sm mb-1 dark:text-gray-300')
  const contactClasses = classNames(
    'border-gray-200 border border-gray-400 rounded- bg-white p-6 bg-white dark:bg-gray-800',
    'shadow-sm hover:shadow-xl rounded-xl border border-neutral-200 dark:border-gray-700 transition-shadow duration-300 dark:ring-indigo-900'
  )
  return (
    <section
      id="contact"
      className="w-screen h-full min-h-screen flex flex-col items-center justify-center bg-white dark:bg-gray-900 py-16 px-4"
    >
      <SectionHeader
        sectionTag="Contact Me"
        sectionTitle="Let's get in touch."
        align="right"
      />
      <div className="flex flex-col md:flex-row w-full gap-10 items-center justify-center">
        <div className="h-fit md:h-130 w-full max-w-xl font-bold flex flex-col gap-8 p-4">
          <div className="text-2xl md:text-3xl font-semibold text-center pb-4">
            Contact Info
          </div>
          <a
            className={contactClasses}
            href="mailto:fikriabr96@gmail.com"
            target="_blank"
          >
            Email
            <br />
            <span className="text-gray-400">fikriabr96@gmail.com</span>
          </a>
          <a
            className={contactClasses}
            href="https://www.linkedin.com/in/fikri-abdul-rahman/"
            target="_blank"
          >
            LinkedIn
            <br />
            <span className="text-gray-400">fikri-abdul-rahman</span>
          </a>
          <a
            className={contactClasses}
            href="https://github.com/fikriabr"
            target="_blank"
          >
            Github
            <br />
            <span className="text-gray-400">fikriabr</span>
          </a>
        </div>

        <div className="w-full md:w-fit">
          <div className="text-2xl md:text-3xl font-semibold text-center pb-4">
            Leave a message
          </div>
          <div className="container md:max-w-xl flex items-center justify-center bg-white dark:bg-gray-800 shadow-lg rounded-3xl p-6 md:p-12 border border-neutral-200 dark:border-gray-700 transition-shadow duration-300 dark:ring-indigo-900 ml-0">
            <div className="w-full">
              <form
                action="https://formsubmit.co/fikricc96@gmail.com"
                method="POST"
                className="w-full space-y-4"
              >
                {/* required by FormSubmit */}
                <input type="hidden" name="_captcha" value="false" />
                <input
                  type="hidden"
                  name="_subject"
                  value="New Contact Form Message"
                />
                <input type="hidden" name="_template" value="table" />
                <div className="flex flex-col md:grid md:grid-cols-2 gap-6">
                  <div className="flex flex-col gap-6">
                    <div>
                      <label className={inputLabelStyle}>Name</label>
                      <input
                        type="text"
                        name="name"
                        required
                        className={inputClasses}
                      />
                    </div>

                    <div>
                      <label className={inputLabelStyle}>Email</label>
                      <input
                        type="email"
                        name="email"
                        required
                        className={inputClasses}
                      />
                    </div>
                  </div>
                  <div className="flex flex-col gap-6">
                    <div>
                      <label className={inputLabelStyle}>Phone Number</label>
                      <input
                        type="text"
                        name="phoneNumber"
                        required
                        className={inputClasses}
                      />
                    </div>

                    <div>
                      <label className={inputLabelStyle}>Address</label>
                      <input
                        type="text"
                        name="address"
                        className={inputClasses}
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <label className={inputLabelStyle}>Message</label>
                  <textarea
                    name="message"
                    rows="4"
                    required
                    className={inputClasses}
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
                >
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default ContactForm
