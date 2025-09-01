## Required Installations:
1. [Ruby](https://www.ruby-lang.org/en/downloads/)
	
2. Ruby on Rails Framwork. From terminal/cmd:
```
gem install rails
```
3.I suggest you to choose Sqlite because it is easy. Do not change anything, let the database configuration sets by default


## Project Configurations:
1. Clone 'rails-crud' project to 'your destination'
```
cd 'your destination'
git clone https://github.com/enockdev44/ror-crud.git
```

2. Install bundle
```
cd 'ror-crud'
bundle install

```

3. Run migrations for the project to build its tables on sakila database:
```
rails db:migrate
```

4. Run Server:
```
rails server --port:9000
```

5. Open your browser, navigate to:
* 'localhost:9000' for public access