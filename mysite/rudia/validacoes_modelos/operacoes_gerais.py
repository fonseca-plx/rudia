from django.db import models

class OperacoesValidacao:
    @staticmethod
    def adicionar_mensagens_erros(key:str, message:str, errors:dict) -> None:
        if key not in errors:
            errors[key] = []
        errors[key].append(message)
    
    @staticmethod
    def contem_apenas_letras_e_espacos(texto:str) -> bool:
        return all(char.isalpha() or char == ' ' for char in texto)
    
    @staticmethod
    def validar_foreign_key(key:str, campo_valor, campo_nome: str, modelo: type[models.Model], errors: dict) -> bool:
        erro_nao_encontrado = True
        if not campo_valor:
            erro_nao_encontrado = False
            OperacoesValidacao.adicionar_mensagens_erros(key, f"O campo '{campo_nome}' é obrigatório.", errors)
        elif not hasattr(campo_valor, 'id') or not modelo.objects.filter(pk=campo_valor.id).exists():
            erro_nao_encontrado = False
            OperacoesValidacao.adicionar_mensagens_erros(key, f"O {campo_nome} especificado não existe.", errors)
        
        return erro_nao_encontrado