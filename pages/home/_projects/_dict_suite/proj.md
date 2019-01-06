This is a collection of python scripts creating custom word lists for cracking passwords. The need for these
scripts emerged by the language _and cultural_ shortcomings of the pre-made word lists found in the internet.
Most Greeks choose **greeklish** words for their passwords and those will never be found on a general purpose
word list.

Specifically, this script suite consists of the following three scripts. They can be used separately or
in conjunction with each other.

**greek-csr**: Changes the case of greek words. It can also tanscode the given word-list from any encoding to UTF-8.

**greeklish-gen**: Converts the given word-list from greek to greeklish. The list generated can have 
various levels of complexity and thus can get enormous in size. Be smart on choosing a relative  word-list to begin with.

**number-gen**: Generates a word list with telephone numbers. You can set the prefix so the list stays small in size.
Given the frequency of telephone numbers used as passwords, this script seems the most useful and actually yields the
fastest results.

This suite is created for testing purposes only. Please use responsively

[modeline]: # ( vim: set ts=2 sw=2 expandtab wrap linebreak nolist textwidth=0 wrapmargin=0 fileencoding=utf-8: )