.PHONY: build test demo grafico serve assets check clean

build:
	./bin/ara181 --version

test:
	node --test tests/*.test.ts

demo:
	./bin/ara181 demo

grafico:
	./bin/ara181 grafico > assets/grafico.svg

serve:
	./bin/ara181 serve

assets:
	python3 tools/make_assets.py

check: test
	./bin/ara181 grafico > /tmp/ara181-grafico-check.svg
	diff assets/grafico.svg /tmp/ara181-grafico-check.svg
	./bin/ara181 demo > /dev/null
	./bin/ara181 avaliar exemplo/planta.json > /dev/null

clean:
	rm -rf node_modules dist
