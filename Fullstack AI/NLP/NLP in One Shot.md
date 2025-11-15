https://youtu.be/ENLEjGozrio

## **Roadmap of NLP**
- **Step 1: Text Preprocessing - Tokenization, Lemmatization**
    - _(Associated concept on the left: Cleaning the I/P [Input])_
- **Step 2: Text Preprocessing 2 -> BOW, TFIDF, Unigram**
    - _(Associated concept on the left: Input text -> Vectors)_
- **Step 3: Text Preprocessing 3 -> Word2Vec, AvgWord2Vec**
    - _(Associated concept on the left: I/P text -> Vectors)_
- **Step 4: RNN, LSTM RNN, GRU RNN**
    - _(Associated concept on the left: Neural N/W [Network])_
    - _(Leads to: Deep Learning)_
- **Step 5: Text Preprocessing -> Word Embedding**
- **Step 6: TRANSFORMER**

## Basic Terminologies
- Corpus --> paragraf
- Sentence --> kalimat dalam paragraf dipisahkan titik
- Word --> kata 
- Vocab --> kata unik

## Tokenization
ada dua opensource tools
- nltk
- spacy
### nltk
- sentence tokenizer
- word tokenizer
- Tree Bank of Word
```python
documents=sent_tokenize(corpus)
word_tokenize(corpus)
wordpunct_tokenize(corpus)

TreebankWordTokenizer()
```

## Stemming
Stemming adalah mengubah huruf menajdi kata dasarnya atau root word nya. 
misal go, goes, gone --> go | 
eat, eating, eaten --> eat

ada beberapa stemmer yang bisa digunakan
- porterstemmer
  Bisa salah terkait kata terntentu yg bisa merubah makna
  history --> histori, congratulation--> congratul
  ```python
from nltk.stem import PorterStemmer
stemming=PorterStemmer()
for word in words:
    print(word+"---->"+stemming.stem(word))
eating---->eat
eats---->eat
eaten---->eaten
writing---->write
writes---->write
programming---->program
programs---->program
history---->histori
finally---->final
finalized---->final

In [5]:

stemming.stem('congratulations')
'congratul'

In [7]:

stemming.stem("sitting")

Out[7]:

'sit'
```