from django.core.exceptions import ValidationError


class StrongPasswordValidator:
    """Valida a política mínima de senha forte do Rudia."""

    def validate(self, password, user=None):
        if not any(char.isupper() for char in password):
            raise ValidationError(
                "A senha deve conter pelo menos uma letra maiúscula.",
                code="password_no_upper",
            )

        if not any(char.islower() for char in password):
            raise ValidationError(
                "A senha deve conter pelo menos uma letra minúscula.",
                code="password_no_lower",
            )

        if not any(char.isdigit() for char in password):
            raise ValidationError(
                "A senha deve conter pelo menos um número.",
                code="password_no_digit",
            )

        if not any(not char.isalnum() for char in password):
            raise ValidationError(
                "A senha deve conter pelo menos um caractere especial.",
                code="password_no_special",
            )

    def get_help_text(self):
        return (
            "Sua senha deve conter pelo menos uma letra maiúscula, "
            "uma letra minúscula, um número e um caractere especial."
        )
