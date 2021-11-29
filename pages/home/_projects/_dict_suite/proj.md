This is a collection of python scripts for creating custom word lists used password cracking. The need for these scripts
emerged by the language **and cultural** shortcomings of the pre-made word lists found in the internet. Most Greeks
choose **Greeklish** words for their passwords and those can not be found on a general purpose word list.

Specifically, this script suite consists of the following three scripts. They can be used separately or in conjunction
with each other.

* **greek-csr**: Changes the case of Greek words. It can also tanscode the given word-list from any encoding to UTF-8.
* **greeklish-gen**: Converts the given word-list from Greek to Greeklish. The list generated can have various levels of
  complexity and thus can get enormous in size. A smart seeding word-list selection will go a long way.
* **number-gen**: Generates a word list with telephone numbers. A prefix can be set so the list stays small. Given the
  frequency of telephone numbers used as passwords, this script seems the most useful and actually yields the fastest
  results.

This suite is created for testing purposes only

[modeline]: # ( vim: set ts=2 sw=2 expandtab wrap linebreak nolist textwidth=0 wrapmargin=0 fileencoding=utf-8: )